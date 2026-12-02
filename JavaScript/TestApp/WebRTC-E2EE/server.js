const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

const port = process.env.PORT || 8081;

app.use("/css", express.static(__dirname + "/src/css/"));
app.use("/scripts", express.static(__dirname + "/src/js/"));
app.use("/dist", express.static(__dirname + "/dist/"));
app.use("/images", express.static(__dirname + "/src/images/"));
app.use("/models", express.static(__dirname + "/src/js/models"));
// Admin component may request CSS from the site root.
app.use((req, res, next) => {
  if (!req.path.endsWith(".css")) {
    return next();
  }
  return express.static(path.join(__dirname, "dist"), { index: false })(
    req,
    res,
    next
  );
});

app.get("/", function (req, res) {
  const distHtml = path.join(__dirname, "dist", "index.html");
  if (!fs.existsSync(distHtml)) {
    res
      .status(500)
      .send("dist/index.html is missing — run `npm start` (or `npm run build`) first.");
    return;
  }
  res.sendFile(distHtml);
});

let shared;
let keyPair;

let numberOfClients;

const initialRoomIds = new Array();
const currentRoomIds = new Map();
const meetingHostIds = new Map();
const participantIds = new Map();
const participantsCount = new Map();

const ServerEvents = {
  JOIN: "join",
  START_CALL: "start_call",
  WEBRTC_OFFER: "webrtc_offer",
  WEBRTC_ANSWER: "webrtc_answer",
  WEBRTC_ICE_CANDIDATE: "webrtc_ice_candidate",
  MEETING_LEFT: "meeting_left",
  NEW_GROUP: "new_group",
  JOIN_NEW_ROOM: "join_new_room",
  MEETING_END: "meeting_end",
  LEAVE_ROOM: "leave_room",
  ROOM_CREATED: "room_created",
  ROOM_JOINED: "room_joined",
  ROOM_ID_CHANGED: "room_id_changed",
  FULL_ROOM: "full_room",
  SAVE_KEYS: "save_keys",
};

io.on("connection", (socket) => {
  socket.on(ServerEvents.JOIN, (roomId) => {
    const roomClients = io.sockets.adapter.rooms[roomId] || { length: 0 };
    numberOfClients = roomClients.length;
    console.log("numberOfClients :" + numberOfClients);

    if (numberOfClients == 0) {
      console.log(
        `Creating room ${roomId} and emitting room_created socket event`
      );
      socket.join(roomId);
      initialRoomIds.push(roomId);
      currentRoomIds[roomId] = roomId;
      meetingHostIds[roomId] = socket.id;

      participantsCount[roomId] = participantIds[socket.id] =
        numberOfClients + 1;
      const participantId = participantIds[socket.id];
      socket.emit(ServerEvents.ROOM_CREATED, roomId, participantId);
    } else if (numberOfClients > 0) {
      console.log(
        `Joining room ${roomId} and emitting room_joined socket event`
      );
      if (initialRoomIds.includes(roomId) && currentRoomIds[roomId] != roomId) {
        roomId = currentRoomIds[roomId];
        socket.emit(ServerEvents.ROOM_ID_CHANGED, roomId);
      }
      socket.join(roomId);
      participantsCount[roomId] = participantIds[socket.id] =
        participantsCount[roomId] + 1;
      const participantId = participantIds[socket.id];
      socket.emit(ServerEvents.ROOM_JOINED, {
        roomId,
        shared,
        keyPair,
        participantId,
      });
    } else {
      console.log(`Can't join room ${roomId}, emitting full_room socket event`);
      socket.emit(ServerEvents.FULL_ROOM, roomId);
    }
  });

  socket.on(ServerEvents.START_CALL, (roomId, isAuthenticatedParticipant) => {
    console.log(`Broadcasting start_call event to peers in room ${roomId}`);
    const senderId = participantIds[socket.id];
    socket.broadcast
      .to(roomId)
      .emit(ServerEvents.START_CALL, senderId, isAuthenticatedParticipant);
  });
  socket.on(ServerEvents.WEBRTC_OFFER, (event) => {
    console.log(
      `Broadcasting webrtc_offer event to peers in room ${event.roomId} with SDP ${event.sdp}`
    );
    const senderId = participantIds[socket.id];
    socket.broadcast
      .to(event.roomId)
      .emit(
        ServerEvents.WEBRTC_OFFER,
        event.sdp,
        senderId,
        event.isAuthenticatedParticipant
      );
  });
  socket.on(ServerEvents.WEBRTC_ANSWER, (event) => {
    console.log(
      `Broadcasting webrtc_answer event to peers in room ${event.roomId}`
    );
    const senderId = participantIds[socket.id];
    socket.broadcast
      .to(event.roomId)
      .emit(
        ServerEvents.WEBRTC_ANSWER,
        event.sdp,
        senderId,
        event.remotePeerId
      );
  });
  socket.on(ServerEvents.WEBRTC_ICE_CANDIDATE, (event) => {
    console.log(
      `Broadcasting webrtc_ice_candidate event to peers in room ${event.roomId}`
    );
    const senderId = participantIds[socket.id];
    socket.broadcast
      .to(event.roomId)
      .emit(ServerEvents.WEBRTC_ICE_CANDIDATE, event, senderId);
  });

  socket.on(ServerEvents.MEETING_LEFT, (roomId) => {
    console.log(`Broadcasting meeting_left event to peers in room ${roomId}`);
    let initialRoomId;
    Object.entries(currentRoomIds).forEach(([key, value]) => {
      if (roomId == value) {
        initialRoomId = key;
      }
    });
    const senderId = participantIds[socket.id];
    socket.leave(roomId);
    participantIds.delete(socket.id);
    socket.broadcast
      .to(roomId)
      .emit(ServerEvents.MEETING_LEFT, senderId, meetingHostIds[initialRoomId]);
  });

  socket.on(ServerEvents.NEW_GROUP, (existingRoomId, newRoomId) => {
    let initialRoomId;
    Object.entries(currentRoomIds).forEach(([key, value]) => {
      if (existingRoomId == value) {
        initialRoomId = key;
      }
    });
    currentRoomIds[initialRoomId] = newRoomId;
    console.log(
      `Broadcasting new_group event to peers in room ${existingRoomId}`
    );
    socket.broadcast.to(existingRoomId).emit(ServerEvents.NEW_GROUP, newRoomId);
  });

  socket.on(ServerEvents.SAVE_KEYS, (event) => {
    keyPair = event.keyPair;
  });

  socket.on(ServerEvents.JOIN_NEW_ROOM, (room) => {
    console.log(`Joining new room  ${room}`);
    socket.join(room);
  });

  socket.on(ServerEvents.MEETING_END, (room) => {
    console.log(`Meeting ended by host for room ${room}`);
    socket.leave(room);
    socket.broadcast.to(room).emit(ServerEvents.MEETING_END);
  });

  socket.on(ServerEvents.LEAVE_ROOM, (room) => {
    console.log(`Leaving room ${room}`);
    socket.leave(room);
  });
});

http
  .listen(port, () => {
    console.log(`WebRTC-E2EE ready at http://localhost:${port}`);
  })
  .on("error", (err) => {
    if (err && err.code === "EADDRINUSE") {
      console.error(`Port ${port} is already in use. Set PORT or stop the other process.`);
    } else {
      console.error(err);
    }
    process.exit(1);
  });
