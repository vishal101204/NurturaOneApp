// DashboardPage.js
import React, { useState, useEffect } from "react";
import { ref, query, orderByChild, limitToLast, onValue} from "firebase/database";
import { db } from "../../firebase";
import { Box, Toolbar,  CardContent, Typography, Divider } from "@mui/material"; // <-- new imports
import babyIcon from "../../Assets/baby.svg";
import breathingIcon from "../../Assets/breathingRate_normal.svg";
import heartbeatIcon from "../../Assets/heartbeat_normal.svg";
import sleepIcon from "../../Assets/sleep_normal.svg";
import tempIcon from "../../Assets/temp_normal.svg";
import waterIcon from "../../Assets/water.svg";
import crib from "../../Assets/baby-carriage.svg";
import { Button, Card } from "react-bootstrap";
import { Calendar4, Plus, Wifi, WifiOff } from "react-bootstrap-icons";
import { getAuth, onAuthStateChanged } from "firebase/auth";


const drawerWidth = 250; // keep this in sync with your Navbar drawerWidth

// Make cards responsive by using 100% width and a reasonable maxWidth
const cardStyle = {
  margin: "20px auto",
  width: "100%",
  maxWidth: "1100px", // was 1300px — reduced and made responsive
  border: "1px solid rgba(0,0,0,0.1)",
  borderRadius: "12px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  boxSizing: "border-box",
};

const getStatus = (value, range) => {
  if (value < range[0] || value > range[1]) return { status: "High/Low", color: "red" };
  if (value === range[0] || value === range[1]) return { status: "Borderline", color: "yellow" };
  return { status: "Normal", color: "green" };
};

// const cardStyle = {
//   borderRadius: "16px",
//   boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//   border: "none",
// };

const UserInfoCard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  if (!user) {
    return <p>No user logged in</p>;
  }

  return (
    <Card style={cardStyle}>
      <Card.Body style={{ padding: "28px 40px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
          <Calendar4 size={36} style={{ marginRight: "14px", color: "#0d6efd" }} />
          <span style={{ fontSize: "1.75rem", fontWeight: 600 }}>
            {user.displayName || "User"}'s Dashboard
          </span>
        </div>

        {/* User Info */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            fontSize: "1.1rem",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Email", value: user.email || "N/A" },
            { label: "Phone", value: user.phoneNumber || "N/A" },
            { label: "User ID", value: user.uid },
          ].map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span>·</span>}
              <span>
                <span style={{ color: "rgba(0,0,0,0.6)", marginRight: "6px" }}>
                  {item.label}:
                </span>
                <span style={{ fontWeight: 600, color: "#212529" }}>
                  {item.value}
                </span>
              </span>
            </React.Fragment>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};




// const UserInfoCard = ({ user }) => (
//   <Card style={cardStyle}>
//     <Card.Body style={{ padding: "28px 40px" }}>
//       <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
//         <Calendar4 size={36} style={{ marginRight: "14px", color: "#0d6efd" }} />
//         <span style={{ fontSize: "1.75rem", fontWeight: 600 }}>{user.name}'s Dashboard</span>
//       </div>
//       <div style={{ display: "flex", gap: "32px", fontSize: "1.1rem", flexWrap: "wrap" }}>
//         {[
//           { label: "Age", value: user.age },
//           { label: "Weight", value: user.weight },
//           { label: "Height", value: user.height },
//         ].map((item, index) => (
//           <React.Fragment key={index}>
//             {index > 0 && <span>·</span>}
//             <span>
//               <span style={{ color: "rgba(0,0,0,0.6)", marginRight: "6px" }}>{item.label}:</span>
//               <span style={{ fontWeight: 600, color: "#212529" }}>{item.value}</span>
//             </span>
//           </React.Fragment>
//         ))}
//       </div>
//     </Card.Body>
//   </Card>
// );

const DevicesCard = ({ devices }) => (
  <Card style={cardStyle}>
    <Card.Body style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h3 style={{ fontSize: "18px", fontWeight: 600, margin: 0 }}>Connected Devices</h3>
        <Button
          style={{
            backgroundColor: "#ff7043",
            border: "none",
            borderRadius: "8px",
            padding: "8px 14px",
            display: "flex",
            alignItems: "center",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          <Plus size={18} color="#fff" style={{ marginRight: "8px" }} /> Add Device
        </Button>
      </div>
      <div style={{ display: "flex", gap: "16px", width: "100%", flexWrap: "wrap" }}>
        {devices.map((device, index) => {
          const connected = device.status === "Connected";
          return (
            <Card
              key={index}
              style={{
                flex: "1 1 220px",
                textAlign: "center",
                border: 0,
                borderRadius: "12px",
                padding: "20px",
                backgroundColor: connected ? "rgba(25, 135, 84, 0.08)" : "rgba(220, 53, 69, 0.06)",
                boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
                minWidth: 220,
              }}
            >
              <Card.Body style={{ padding: "16px" }}>
                <div style={{ marginBottom: "12px" }}>
                  <img src={device.icon} alt={device.name} width="40" height="40" />
                </div>
                <h5 style={{ fontWeight: 600, margin: "0 0 6px 0" }}>{device.name}</h5>
                <p
                  style={{
                    margin: 0,
                    fontWeight: 400,
                    color: connected ? "green" : "red",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "4px",
                  }}
                >
                  {connected ? <Wifi /> : <WifiOff />}
                  {device.status}
                </p>
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </Card.Body>
  </Card>
);





const VitalsCard = ({ vitals }) => {
  // Convert your vitals object into an array of vitals
  const vitalsList = [
    {
      name: "Heart Rate",
      value: vitals.heartRate,
      unit: "bpm",
      range: [60, 100],
      icon: heartbeatIcon,
    },
    {
      name: "Temperature",
      value: vitals.temperature,
      unit: "°F",
      range: [97, 99],
      icon: tempIcon,
    },
    {
      name: "Behavior",
      value: vitals.behavior,
      unit: "",
      range: [0, 1], // dummy range for status
      icon: breathingIcon,
    },
    {
      name: "Sleep",
      value: vitals.sleep,
      unit: "hrs",
      range: [6, 9],
      icon: sleepIcon,
    },
  ];

  return (
    <Card style={{ padding: "20px", borderRadius: "20px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
      <div style={{ display: "flex", gap: "16px", justifyContent: "space-between", flexWrap: "wrap" }}>
        {vitalsList.map((vital, index) => {
          const { status, color } = getStatus(vital.value, vital.range);
          const bgColor =
            color === "green"
              ? "rgba(25,135,84,0.06)"
              : color === "yellow"
              ? "rgba(255,193,7,0.06)"
              : "rgba(220,53,69,0.06)";
          const badgeBgColor =
            color === "green"
              ? "rgba(25,135,84,0.12)"
              : color === "yellow"
              ? "rgba(255,193,7,0.12)"
              : "rgba(220,53,69,0.12)";

          return (
            <Card
              key={index}
              style={{
                flex: "1 1 240px",
                textAlign: "center",
                border: 0,
                borderRadius: "12px",
                padding: "20px",
                backgroundColor: bgColor,
                boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
                minWidth: 240,
              }}
            >
              {/* Status Badge */}
              <div style={{ textAlign: "right", marginBottom: "8px" }}>
                <span
                  style={{
                    fontSize: "12px",
                    color: "#000",
                    fontWeight: 500,
                    backgroundColor: badgeBgColor,
                    padding: "2px 8px",
                    borderRadius: "12px",
                  }}
                >
                  {status}
                </span>
              </div>

              {/* Title + Icon */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <h5 style={{ fontWeight: 600, margin: 0 }}>{vital.name}</h5>
                <img src={vital.icon} alt={vital.name} style={{ width: 24, height: 24 }} />
              </div>

              {/* Value + Range */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ fontWeight: 600, fontSize: "18px", marginBottom: "4px" }}>
                  {vital.value} {vital.unit}
                </span>
                <span style={{ fontWeight: 400, fontSize: "12px", color: "#6c757d" }}>
                  {vital.range[0]} - {vital.range[1]} {vital.unit}
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Timestamp */}
      <p style={{ fontSize: "12px", color: "#6c757d", marginTop: "12px", textAlign: "right" }}>
        {vitals.timestamp
          ? new Date(vitals.timestamp * 1000).toLocaleString()
          : "N/A"}
      </p>
    </Card>
  );
};




// const VitalsCard = ({ vitals }) => (
//   <Card style={{ ...cardStyle, padding: "20px" }}>
//     <div style={{ display: "flex", gap: "16px", justifyContent: "space-between", flexWrap: "wrap" }}>
//       {vitals.map((vital, index) => {
//         const { status, color } = getStatus(vital.value, vital.range);
//         const bgColor = color === "green" ? "rgba(25,135,84,0.06)" : color === "yellow" ? "rgba(255,193,7,0.06)" : "rgba(220,53,69,0.06)";
//         const badgeBgColor = color === "green" ? "rgba(25,135,84,0.12)" : color === "yellow" ? "rgba(255,193,7,0.12)" : "rgba(220,53,69,0.12)";

//         return (
//           <Card
//             key={index}
//             style={{
//               flex: "1 1 240px",
//               textAlign: "center",
//               border: 0,
//               borderRadius: "12px",
//               padding: "20px",
//               backgroundColor: bgColor,
//               boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
//               minWidth: 240,
//             }}
//           >
//             <Card.Header style={{ padding: 0 }}>
//               <span
//                 style={{
//                   float: "right",
//                   fontSize: "12px",
//                   color: "#000",
//                   fontWeight: 500,
//                   backgroundColor: badgeBgColor,
//                   padding: "2px 8px",
//                   borderRadius: "12px",
//                   marginTop: "-15px",
//                 }}
//               >
//                 {status}
//               </span>
//             </Card.Header>
//             <Card.Body style={{ padding: "16px" }}>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
//                 <h5 style={{ fontWeight: 600, margin: 0 }}>{vital.name}</h5>
//                 <img src={vital.icon} alt={vital.name} style={{ width: 24, height: 24 }} />
//               </div>
//               <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
//                 <span style={{ fontWeight: 600, fontSize: "18px", marginBottom: "4px" }}>
//                   {vital.value} {vital.unit}
//                 </span>
//                 <span style={{ fontWeight: 400, fontSize: "12px", color: "#6c757d" }}>
//                   {vital.range[0]} - {vital.range[1]} {vital.unit}
//                 </span>
//               </div>
//             </Card.Body>
//           </Card>
//         );
//       })}
//     </div>
//   </Card>
// );

// 



const DashboardPage = () => {
  const [user, setUser] = useState(null);

  const [devices, setDevices] = useState([
    { name: "Vital Monitor", status: "Disconnected", icon: heartbeatIcon },
    { name: "Smart Crib", status: "Disconnected", icon: crib },
    { name: "Smart Bottle", status: "Disconnected", icon: waterIcon },
    { name: "Baby Camera", status: "Disconnected", icon: babyIcon },
  ]);

  // 👇 now just one object, not array
  const [vitals, setVitals] = useState(null);

  useEffect(() => {
    const monitoringRef = query(
      ref(db, "child_monitoring"),
      orderByChild("timestamp"),
      limitToLast(1) // only get the latest record
    );

    const unsubscribe = onValue(monitoringRef, (snapshot) => {
      if (snapshot.exists()) {
        snapshot.forEach((childSnapshot) => {
          const latest = childSnapshot.val();

          setVitals({
            heartRate: latest.heart_rate ? Math.round(latest.heart_rate) : 0,
            temperature: latest.temperature || 0,
            behavior: latest.behavior || "Unknown",
            sleep: latest.sleep || 0,
            timestamp: latest.timestamp,
          });

          // update device status
          setDevices((prev) =>
            prev.map((d) =>
              d.name === "Vital Monitor" ? { ...d, status: "Connected" } : d
            )
          );
        });
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 3,
        ml: { xs: 0, sm: `${drawerWidth}px` },
      }}
    >
      <Toolbar />
      {user && <UserInfoCard user={user} />}
      <DevicesCard devices={devices} />
      {vitals && <VitalsCard vitals={vitals} />} {/* 👈 pass one object */}
    </Box>
  );
};

// const DashboardPage = () => {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const auth = getAuth();
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser || null);
//     });
//     return () => unsubscribe();
//   }, []);
//   const [devices, setDevices] = useState([
//     { name: "Vital Monitor", status: "Disconnected", icon: heartbeatIcon },
//     { name: "Smart Crib", status: "Disconnected", icon: crib },
//     { name: "Smart Bottle", status: "Disconnected", icon: waterIcon },
//     { name: "Baby Camera", status: "Disconnected", icon: babyIcon },
//   ]);

//   const [vitals, setVitals] = useState([
//     { name: "Heart Rate", value: 0, range: [100, 160], unit: "bpm", icon: heartbeatIcon },
//     { name: "Temperature", value: 0, range: [97, 99], unit: "°F", icon: tempIcon },
//     { name: "Behavior", value: "Unknown", range: [], unit: "", icon: babyIcon },
//     { name: "Sleep Quality", value: 0, range: [0, 8], unit: "hours", icon: sleepIcon },
//   ]);

//   useEffect(() => {
//     const monitoringRef = ref(db, "child_monitoring");

//     // Listen continuously for updates
//     onValue(monitoringRef, (snapshot) => {
//       const data = snapshot.val();
//       if (data) {
//         // Get the latest record (last key)
//         const lastKey = Object.keys(data).pop();
//         const latest = data[lastKey];

//         console.log("Datas "+latest.heart_rate+" "+  latest.temperature);
//         // Update vitals with new data
//         setVitals([
//           { name: "Heart Rate", value: latest.heart_rate ? Math.round(latest.heart_rate) : 0  || 0, range: [100, 160], unit: "bpm", icon: heartbeatIcon },
//           { name: "Temperature", value: latest.temperature || 0, range: [97, 99], unit: "°F", icon: tempIcon },
//           { name: "Behavior", value: latest.behavior || "Unknown", range: [], unit: "", icon: babyIcon },
//           { name: "Sleep Quality", value: latest.sleep || 0, range: [0, 8], unit: "hours", icon: sleepIcon },
//         ]);

//         // Update device status dynamically
//         setDevices((prev) =>
//           prev.map((d) =>
//             d.name === "Vital Monitor"
//               ? { ...d, status: "Connected" }
//               : d
//           )
//         );
//       }
//     });
//   }, []);

//   return (
//     <Box
//       component="main"
//       sx={{
//         flexGrow: 1,
//         p: 3,
//         ml: { xs: 0, sm: `${drawerWidth}px` },
//       }}
//     >
//       <Toolbar />
//       {user && <UserInfoCard user={user} />}
//       <DevicesCard devices={devices} />
//       <VitalsCard vitals={vitals} />
//     </Box>
//   );
// };

/*const DashboardPage = () => {
  const [user, setUser] = useState({
    name: "Emma",
    age: 23,
    weight: "65kg",
    height: "175cm",
  });

  const [devices, setDevices] = useState([
    { name: "Vital Monitor", status: "Disconnected", icon: heartbeatIcon },
    { name: "Smart Crib", status: "Disconnected", icon: crib },
    { name: "Smart Bottle", status: "Disconnected", icon: waterIcon },
    // { name: "Baby Camera", status: "Disconnected", icon: babyIcon },
  ]);

  const [vitals, setVitals] = useState([
    { name: "Heart Rate", value: 0, range: [100, 160], unit: "bpm", icon: heartbeatIcon },
    { name: "Temperature", value: 0, range: [97, 99], unit: "°F", icon: tempIcon },
    { name: "Breathing Rate", value: 0, range: [30, 60], unit: "rpm", icon: breathingIcon },
    { name: "Sleep Quality", value: 0, range: [0, 8], unit: "hours", icon: sleepIcon },
  ]);

  useEffect(() => {
    const monitoringRef = ref(db, "child_monitoring");

    // Listen continuously for updates
    onValue(monitoringRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Get the latest record (last key)
        const lastKey = Object.keys(data).pop();
        const latest = data[lastKey];

        // Update vitals
        setVitals([
          { name: "Heart Rate",  value: latest.heart_rate ? Math.round(latest.heart_rate) : 0 || 0, range: [100, 160], unit: "bpm", icon: heartbeatIcon },
          { name: "Temperature", value: latest.temperature || 0, range: [97, 99], unit: "°F", icon: tempIcon },
          { name: "Breathing Rate", value: latest.breathing_rate || 0, range: [30, 60], unit: "rpm", icon: breathingIcon },
          { name: "Sleep Quality", value: latest.sleep || 0, range: [0, 8], unit: "hours", icon: sleepIcon },
        ]);

        // Update device status dynamically (example: vital monitor = connected if data flowing)
        setDevices((prev) =>
          prev.map((d) =>
            d.name === "Vital Monitor"
              ? { ...d, status: "Connected" }
              : d
          )
        );
      }
    });
  }, []);

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 3,
        ml: { xs: 0, sm: `${drawerWidth}px` },
      }}
    >
      <Toolbar />
      <UserInfoCard user={user} />
      <DevicesCard devices={devices} />
      <VitalsCard vitals={vitals} />
    </Box>
  );
};*/



// const DashboardPage = () => {
//   const [user, setUser] = useState({ name: "Emma", age: 23, weight: "65kg", height: "175cm" });
//   const [devices, setDevices] = useState([
//     { name: "Vital Monitor", status: "Connected", icon: heartbeatIcon },
//     { name: "Smart Crib", status: "Disconnected", icon: crib },
//     { name: "Smart Bottle", status: "Connected", icon: waterIcon },
//     { name: "Baby Camera", status: "Disconnected", icon: babyIcon },
//   ]);
//   const [vitals, setVitals] = useState([
//     { name: "Heart Rate", value: 120, range: [100, 160], unit: "bpm", icon: heartbeatIcon },
//     { name: "Temperature", value: 98.6, range: [97, 99], unit: "°F", icon: tempIcon },
//     { name: "Breathing Rate", value: 30, range: [30, 60], unit: "rpm", icon: breathingIcon },
//     { name: "Sleep Quality", value: 3.5, range: [0, 8], unit: "hours", icon: sleepIcon },
//   ]);

//   useEffect(() => {
    
//   }, []);

//   return (
    
//     <Box
//       component="main"
//       sx={{
//         flexGrow: 1,
//         p: 3,
//         ml: { xs: 0, sm: `${drawerWidth}px` }, 
//       }}
//     >
     
//       <Toolbar />
//       <UserInfoCard user={user} />
//       <DevicesCard devices={devices} />
//       <VitalsCard vitals={vitals} />
//     </Box>
//   );
// };

export default DashboardPage;




// import React, { useState, useEffect } from "react";
// import babyIcon from "../../Assets/baby.svg";
// import breathingIcon from "../../Assets/breathingRate_normal.svg";
// import heartbeatIcon from "../../Assets/heartbeat_normal.svg";
// import sleepIcon from "../../Assets/sleep_normal.svg";
// import tempIcon from "../../Assets/temp_normal.svg";
// import waterIcon from "../../Assets/water.svg";
// import crib from "../../Assets/baby-carriage.svg";
// import { Button, Card } from "react-bootstrap";
// import { Calendar4, Plus, Wifi, WifiOff } from "react-bootstrap-icons";

// const cardStyle = {
//   margin: "20px auto",
//   width: "1300px",
//   maxWidth: "95%",
//   border: "1px solid rgba(0,0,0,0.1)",
//   borderRadius: "12px",
//   boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
// };

// const getStatus = (value, range) => {
//   if (value < range[0] || value > range[1])
//     return { status: "High/Low", color: "red" };
//   if (value === range[0] || value === range[1])
//     return { status: "Borderline", color: "yellow" };
//   return { status: "Normal", color: "green" };
// };

// const UserInfoCard = ({ user }) => (
//   <Card style={cardStyle}>
//     <Card.Body style={{ padding: "28px 40px" }}>
//       <div
//         style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}
//       >
//         <Calendar4
//           size={36}
//           style={{ marginRight: "14px", color: "#0d6efd" }}
//         />
//         <span style={{ fontSize: "1.75rem", fontWeight: 600 }}>
//           {user.name}'s Dashboard
//         </span>
//       </div>
//       <div style={{ display: "flex", gap: "32px", fontSize: "1.1rem" }}>
//         {[
//           { label: "Age", value: user.age },
//           { label: "Weight", value: user.weight },
//           { label: "Height", value: user.height },
//         ].map((item, index) => (
//           <React.Fragment key={index}>
//             {index > 0 && <span>·</span>}
//             <span>
//               <span style={{ color: "rgba(0,0,0,0.6)", marginRight: "6px" }}>
//                 {item.label}:
//               </span>
//               <span style={{ fontWeight: 600, color: "#212529" }}>
//                 {item.value}
//               </span>
//             </span>
//           </React.Fragment>
//         ))}
//       </div>
//     </Card.Body>
//   </Card>
// );

// const DevicesCard = ({ devices }) => (
//   <Card style={cardStyle}>
//     <Card.Body style={{ padding: "20px" }}>
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           marginBottom: "20px",
//         }}
//       >
//         <h3 style={{ fontSize: "18px", fontWeight: 600, margin: 0 }}>
//           Connected Devices
//         </h3>
//         <Button
//           style={{
//             backgroundColor: "#ff7043",
//             border: "none",
//             borderRadius: "8px",
//             padding: "8px 14px",
//             display: "flex",
//             alignItems: "center",
//             color: "#fff",
//             fontWeight: 600,
//           }}
//         >
//           <Plus size={18} color="#fff" style={{ marginRight: "8px" }} /> Add
//           Device
//         </Button>
//       </div>
//       <div style={{ display: "flex", gap: "16px", width: "100%" }}>
//         {devices.map((device, index) => {
//           const connected = device.status === "Connected";
//           return (
//             <Card
//               key={index}
//               style={{
//                 flex: 1,
//                 textAlign: "center",
//                 border: 0,
//                 borderRadius: "12px",
//                 padding: "20px",
//                 backgroundColor: connected
//                   ? "rgba(25, 135, 84, 0.1)"
//                   : "rgba(220, 53, 69, 0.1)",
//                 boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
//               }}
//             >
//               <Card.Body style={{ padding: "16px" }}>
//                 <div style={{ marginBottom: "12px" }}>
//                   <img
//                     src={device.icon}
//                     alt={device.name}
//                     width="40"
//                     height="40"
//                   />
//                 </div>
//                 <h5 style={{ fontWeight: 600, margin: "0 0 6px 0" }}>
//                   {device.name}
//                 </h5>
//                 <p
//                   style={{
//                     margin: 0,
//                     fontWeight: 400,
//                     color: connected ? "green" : "red",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     gap: "4px",
//                   }}
//                 >
//                   {connected ? <Wifi /> : <WifiOff />}
//                   {device.status}
//                 </p>
//               </Card.Body>
//             </Card>
//           );
//         })}
//       </div>
//     </Card.Body>
//   </Card>
// );

// const VitalsCard = ({ vitals }) => (
//   <Card style={{ ...cardStyle, padding: "20px" }}>
//     <div
//       style={{ display: "flex", gap: "16px", justifyContent: "space-between" }}
//     >
//       {vitals.map((vital, index) => {
//         const { status, color } = getStatus(vital.value, vital.range);
//         const bgColor =
//           color === "green"
//             ? "rgba(25,135,84,0.1)"
//             : color === "yellow"
//             ? "rgba(255,193,7,0.1)"
//             : "rgba(220,53,69,0.1)";

//         const badgeBgColor =
//           color === "green"
//             ? "rgba(25,135,84,0.2)"
//             : color === "yellow"
//             ? "rgba(255,193,7,0.2)"
//             : "rgba(220,53,69,0.2)";

//         return (
//           <Card
//             key={index}
//             style={{
//               flex: 1,
//               textAlign: "center",
//               border: 0,
//               borderRadius: "12px",
//               padding: "20px",
//               backgroundColor: bgColor,
//               boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
//             }}
//           >
//             <Card.Header style={{ padding: 0 }}>
//               <span
//                 style={{
//                   float: "right",
//                   fontSize: "12px",
//                   color: "#000",
//                   fontWeight: 500,
//                   backgroundColor: badgeBgColor,
//                   padding: "2px 8px",
//                   borderRadius: "12px",
//                   marginTop: "-15px",
//                 }}
//               >
//                 {status}
//               </span>
//             </Card.Header>
//             <Card.Body style={{ padding: "16px" }}>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   marginBottom: "12px",
//                 }}
//               >
//                 <h5 style={{ fontWeight: 600, margin: 0 }}>{vital.name}</h5>
//                 <img
//                   src={vital.icon}
//                   alt={vital.name}
//                   style={{ width: 24, height: 24 }}
//                 />
//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "flex-start",
//                 }}
//               >
//                 <span
//                   style={{
//                     fontWeight: 600,
//                     fontSize: "18px",
//                     marginBottom: "4px",
//                   }}
//                 >
//                   {vital.value} {vital.unit}
//                 </span>
//                 <span
//                   style={{
//                     fontWeight: 400,
//                     fontSize: "12px",
//                     color: "#6c757d",
//                   }}
//                 >
//                   {vital.range[0]} - {vital.range[1]} {vital.unit}
//                 </span>
//               </div>
//             </Card.Body>
//           </Card>
//         );
//       })}
//     </div>
//   </Card>
// );

// const DashboardPage = () => {
//   const [user, setUser] = useState({
//     name: "Emma",
//     age: 23,
//     weight: "65kg",
//     height: "175cm",
//   });
//   const [devices, setDevices] = useState([
//     { name: "Vital Monitor", status: "Connected", icon: heartbeatIcon },
//     { name: "Smart Crib", status: "Disconnected", icon: crib },
//     { name: "Smart Bottle", status: "Connected", icon: waterIcon },
//     { name: "Baby Camera", status: "Disconnected", icon: babyIcon },
//   ]);
//   const [vitals, setVitals] = useState([
//     {
//       name: "Heart Rate",
//       value: 120,
//       range: [100, 160],
//       unit: "bpm",
//       icon: heartbeatIcon,
//     },
//     {
//       name: "Temperature",
//       value: 98.6,
//       range: [97, 99],
//       unit: "°F",
//       icon: tempIcon,
//     },
//     {
//       name: "Breathing Rate",
//       value: 30,
//       range: [30, 60],
//       unit: "rpm",
//       icon: breathingIcon,
//     },
//     {
//       name: "Sleep Quality",
//       value: 3.5,
//       range: [0, 8],
//       unit: "hours",
//       icon: sleepIcon,
//     },
//   ]);

//   useEffect(() => {
//     // fetch data here
//   }, []);

//   return (
//     <>
//       <UserInfoCard user={user} />
//       <DevicesCard devices={devices} />
//       <VitalsCard vitals={vitals} />
//     </>
//   );
// };

// export default DashboardPage;
