import React, { useState } from "react";
import { Container, Typography } from "@mui/material";
import ProjectCard from "./ProjectCard";

function Projects() {
  const [projects, setProjects] = useState([
  {
    id: 1,
    name: "Project Name 1",
    joined: false,
    authorizedUsers: ["Alice", "Bob"],
    hardware: [{ id: 1, name: "HW Set 1", available: 3, total: 10 },
        { id: 2, name: "HW Set 2", available: 7, total: 10 }
    ]
  },
  {
    id: 2,
    name: "Project Name 2",
    joined: true,
    authorizedUsers: ["Charlie", "Dave"],
    hardware: [
      { id: 1, name: "HW Set 1", available: 0, total: 10 },
      { id: 2, name: "HW Set 2", available: 5, total: 10 }
    ]
  },
  {
    id: 3,
    name: "Project Name 3",
    authorizedUsers: ["Eve", "Frank"],
    joined: false,
    hardware: [
      { id: 1, name: "HW Set 1", available: 8, total: 10 },
      { id: 2, name: "HW Set 2", available: 0, total: 10 }
    ]
  }
]);


  // Custom event handler modifies state based on project ID
  const toggleJoin = (projectId) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, joined: !p.joined } : p
      )
    );
  };

  const checkOut = (projectId, hwId, qty) => {
  const amount = Number(qty) || 0;
  if (amount <= 0) return;

  setProjects((prev) =>
    prev.map((p) => {
      if (p.id !== projectId) return p;

      return {
        ...p,
        hardware: p.hardware.map((h) => {
          if (h.id !== hwId) return h;
          const newAvail = Math.max(0, h.available - amount);
          return { ...h, available: newAvail };
        })
      };
    })
  );
};

const checkIn = (projectId, hwId, qty) => {
  const amount = Number(qty) || 0;
  if (amount <= 0) return;

  setProjects((prev) =>
    prev.map((p) => {
      if (p.id !== projectId) return p;

      return {
        ...p,
        hardware: p.hardware.map((h) => {
          if (h.id !== hwId) return h;
          const newAvail = Math.min(h.total, h.available + amount);
          return { ...h, available: newAvail };
        })
      };
    })
  );
};



  return (
    <Container sx={{ mt: 3 }}>
      <Typography variant="h4" sx={{ color: "#1976d2", mb: 2 }}>
        Projects
      </Typography>

      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}          // props pass 1
          onToggleJoin={toggleJoin}  // props pass 2
          onCheckOut={checkOut}      // props pass 3
          onCheckIn={checkIn}        // props pass 4
        />
      ))}
    </Container>
  );
}

export default Projects;
