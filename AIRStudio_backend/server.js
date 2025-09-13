import express from "express";
import http from "http";
import { Server } from "socket.io";
import { addUserToRoom, checkRoom, createRoom, deleteRoom, getUsersInRoom, ishost, removeUserFromRoom } from "./DB/rooms.js";
import cors from "cors";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import supabase from "./DB/supabaseClient.js";
const upload = multer({ storage: multer.memoryStorage() });
const app = express();
app.use(cors());
const server = http.createServer(app);
app.use(express.json());

const io = new Server(server, {
  cors: { origin: "*" }, // allow all origins for development
});

app.post("/uploadRecording", upload.single("file"), async (req, res) => {
  try {
    const { roomId, userId } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ msg: "No file uploaded" });
    if (!roomId || !userId)
      return res.status(400).json({ msg: "Missing roomId or userId" });

    // Generate a unique filename
    const filename = `${uuidv4()}.webm`;

    // Path in Supabase Storage: recordings/roomId/userId/filename
    const filePath = `recordings/${roomId}/${userId}/${filename}`;

    // Upload to Supabase Storage bucket "recordings"
    const { data: storageData, error: storageError } = await supabase.storage
      .from("recordings")
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
      });

    if (storageError) throw storageError;

    // Insert record in DB
    const { data: dbData, error: dbError } = await supabase
      .from("recordings")
      .insert([
        {
          room_id: roomId,
          room_user_id: userId,
          file_path: storageData.path,
        },
      ]);

    if (dbError) throw dbError;

    res.json({ msg: "Recording uploaded", path: storageData.path, dbData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Upload failed", error: err.message });
  }
});



app.post('/create-room', async (req, res) => {
  const { roomId, email } = req.body;
  const time = new Date().toISOString();
  const Room = await checkRoom(roomId);
  if (Room) {
    const { data, error } = await createRoom(roomId, time, email);
    if (error) {
      console.log(error)
      res.json({ error: error.message });
    }
    else {
      console.log("room created");
      res.json({ msg: "room created" });
    }
  } 
  else{
    res.json({msg:"room already exists"});
  }
  //addUserToRoom(roomid,username,ishost,time)
})

app.post('/join-room', async (req, res) => {
  const { roomId, email, username } = req.body;
  const time = new Date().toISOString();
  const { data: usersInRoom } = await getUsersInRoom(roomId);
  const checkHost = await ishost(roomId, email);  // array of objects
  console.log("host:" + checkHost);
  if (usersInRoom.length >= 2) {
    res.json({ msg: 'sorry room is full' });
  }
  else {
    const { data, error } = await addUserToRoom(roomId, username, email, checkHost, time);
    if (error) {
      res.json({ error: error.message })
    }
    else {
      res.json({ msg: "user joined",userId:data.id});
    }
  }
})

app.post('/leave-room', async (req, res) => {
  const { roomId, email } = req.body;

  try {
    const checkHost = await ishost(roomId, email);

    if (checkHost) {
      const result = await deleteRoom(roomId);

      if (!result.success) {
        return res.status(500).json({ msg: "Error deleting room", error: result.error || result.msg });
      }

      return res.json({ msg: "room deleted", deleted: result.deleted });
    } else {
      const result = await removeUserFromRoom(email, roomId);

      if (!result.success) {
        return res.status(500).json({ msg: "Error removing user", error: result.error });
      }
      
      return res.json({ msg: "user left", removed: result });
    }
  } catch (err) {
    console.error("leave-room failed:", err);
    res.status(500).json({ msg: "Unexpected server error", error: err.message });
  }
});


const rooms = {};

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  socket.on("join-room", (roomId) => {
    console.log(roomId);
    if (!rooms[roomId]) {
      rooms[roomId] = [];
      rooms[roomId].push(socket.id);
      socket.join(roomId);
    }
    else if (rooms[roomId].length === 2) {
      socket.emit("room-full");
      socket.leave(roomId);
      return;
    }
    else if (rooms[roomId].length === 1) {
      rooms[roomId].push(socket.id);
      socket.join(roomId);
      io.to(rooms[roomId][0]).emit("initiate-offer");
    }
    console.log(rooms[roomId].length);
    console.log(rooms.length);
  });

  socket.on("offer", ({ roomId, offer }) => {
    socket.to(roomId).emit("offer", { offer });
  });

  socket.on("answer", ({ roomId, answer }) => {
    socket.to(roomId).emit("answer", { answer });
  });

  socket.on("ice-candidate", ({ roomId, candidate }) => {
    socket.to(roomId).emit("ice-candidate", { candidate });
  });
  socket.on("disconnect", () => {
    const roomsJoined = Object.keys(rooms).filter(roomId =>
      rooms[roomId].includes(socket.id)
    );
    roomsJoined.forEach(roomId => {
      rooms[roomId] = rooms[roomId].filter(id => id !== socket.id);
      socket.to(roomId).emit("peer-disconnected");

      if (rooms[roomId].length === 0) {
        delete rooms[roomId];
      }
    });
  });
});

server.listen(3000, () => {
  console.log("Signaling server running on port 3000");
});


