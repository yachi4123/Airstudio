import supabase from './supabaseClient.js';
import dotenv from "dotenv";
dotenv.config();


//check if room already exists
export async function checkRoom(roomId) {
  const {data:room} = await supabase
  .from('rooms')
  .select('*')
  .eq('room_id',roomId)

  if(room.length===0){
    return true;
  }
  else if(room.length>0){
    return false;
  }
}

// Create a new room
export async function createRoom(roomId,createdAt,email) {
  return await supabase
    .from('rooms')
    .insert([{ room_id: roomId,created_at:createdAt,email_id: email }])
    .select()
    .single();
}

// Get room info
export async function getRoom(roomId) {
  return await supabase
    .from('rooms')
    .select('*')
    .eq('room_id', roomId)
    .single();
}

// Add user to a room
export async function addUserToRoom(roomId,username,email,checkHost,time) {
  return await supabase
    .from('room_users')
    .insert([{ 
      room_id: roomId, 
      username,
      email_id: email,
      is_host: checkHost,
      joined_at:time,
    }])
    .select()
    .single();
}

// Get all users in a room
export async function getUsersInRoom(roomId) {
  return await supabase
    .from('room_users')
    .select('*')
    .eq('room_id', roomId);
}

// Remove user from room_users
export async function removeUserFromRoom(email,roomId) {
  // Check if this user was host
  const { data,error } = await supabase
    .from("room_users")       // 1️⃣ choose the table
    .delete()                 // 2️⃣ tell Supabase we want to delete rows
    .eq("room_id", roomId)    // 3️⃣ condition: only rows where room_id = roomId
    .eq("email_id", email)
    .select()

    if (error) {
    return { success: false, error };
  }

  if (!data || data.length === 0) {
    return { success: false, msg: "No matching user found" };
  }

  return { success: true, deleted: data };
}


/// delete the whole room

export async function deleteRoom(roomId) {
    const {data,error} = await supabase
    .from("rooms")
    .delete()
    .eq("room_id",roomId)
    .select()

    if (error) {
    return { success: false, error };
  }

  if (!data || data.length === 0) {
    return { success: false, msg: "No matching user found" };
  }

  return { success: true, deleted: data };
}

// Check if room is full
export async function isRoomFull(roomId) {
  const { data: room } = await getRoom(roomId);
  if (!room) return false;

  const { data: users } = await getUsersInRoom(roomId);
  return users.length >= room.max_users;
}

export async function  ishost(roomId,email) {
  const {data , error} = await supabase
    .from("rooms")
    .select("email_id")
    .eq("room_id",roomId)
    .single();   // one room -> one host

  if (error) {
    console.error("Error:", error);
    return false;
  }

  // Compare stored email_id with current user
  return data.email_id === email;
}
