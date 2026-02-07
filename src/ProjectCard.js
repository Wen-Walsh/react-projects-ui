import React from "react";
import { Card, CardContent, Button, Typography } from "@mui/material";
import HardwareRow from "./HardwareRow";

function ProjectCard({ project, onToggleJoin, onCheckIn, onCheckOut }) {
  return (
    <Card sx={{ mb: 2, borderLeft: "6px solid #1976d2" }}>
      <CardContent>
        <Typography variant="h6" sx={{ color: "#1976d2" }}>
          {project.name}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          Authorized Users:
        </Typography>

        <ul style={{ marginTop: 4 }}>
          {project.authorizedUsers.map((user, index) => (
            <li key={index}>{user}</li>
          ))}
        </ul>

        {project.hardware.map((hw) => (
          <HardwareRow
            key={hw.id}
            hardware={hw}
            onCheckIn={(qty) => onCheckIn(project.id, hw.id, qty)}
            onCheckOut={(qty) => onCheckOut(project.id, hw.id, qty)}
          />
        ))}

        <Button
          variant="contained"
          sx={{ mt: 1, bgcolor: "#1976d2" }}
          onClick={() => onToggleJoin(project.id)}
        >
          {project.joined ? "Leave" : "Join"}
        </Button>
      </CardContent>
    </Card>
  );
}

export default ProjectCard;
