import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
} from "@mui/material";
import { db } from "../../firebase"; // import your firebase.js config
import { ref, onValue, query, orderByChild } from "firebase/database";

const LifeShieldPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const dbRef = query(ref(db, "child_monitoring"), orderByChild("timestamp"));
    const unsubscribe = onValue(dbRef, (snapshot) => {
      if (snapshot.exists()) {
        const items = [];
        snapshot.forEach((child) => {
          items.push({ id: child.key, ...child.val() });
        });
        setData(items.reverse()); // latest first
      } else {
        setData([]);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        LifeShield Monitoring Data
      </Typography>

      {data.length > 0 ? (
        data.map((item) => (
          <Card
            key={item.id}
            sx={{
              mb: 3,
              borderRadius: 3,
              boxShadow: 4,
              p: 2,
              maxWidth: "1000px",
              mx: "auto",
              background: "#f9fafb",
            }}
          >
            <CardContent>
              <Grid container spacing={2}>
                {/* Column 1 */}
                <Grid item xs={12} sm={6}>
                  <Typography variant="body1">
                    <strong>Humidity:</strong> {item.humidity ?? "N/A"}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Temperature:</strong> {item.temperature ?? "N/A"}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Heart Rate:</strong> {Math.round(item.heart_rate) ?? "N/A"}
                  </Typography>
                </Grid>

                {/* Column 2 */}
                <Grid item xs={12} sm={6}>
                  <Typography variant="body1">
                    <strong>Behaviour:</strong> {item.behavior ?? "N/A"}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Other Data:</strong> {item.otherData ?? "N/A"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Timestamp:</strong>{" "}
                    {item.timestamp
                      ? new Date(item.timestamp * 1000).toLocaleString()
                      : "N/A"}
                  </Typography>
                </Grid>
              </Grid>

              <Divider sx={{ mt: 2 }} />
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography>No data available</Typography>
      )}
    </Box>
  );
};

export default LifeShieldPage;



// import React from "react";
// import { Box, Typography } from "@mui/material";

// const LifeShieldPage = () => (
//   <Box>
//     <Typography variant="h5" fontWeight={600}>
//       LifeShield
//     </Typography>
//     <Typography>LifeShield data and controls will appear here.</Typography>
//   </Box>
// );

// export default LifeShieldPage;
