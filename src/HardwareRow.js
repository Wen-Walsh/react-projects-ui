import React, { useState } from "react";
import { Stack, Button, Typography, TextField } from "@mui/material";

function HardwareRow({ hardware, onCheckIn, onCheckOut }) {
  const [qty, setQty] = useState(1);

  const qtyNum = Number(qty);
  return (
    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
      <Typography>
        {hardware.name}: {hardware.available}/{hardware.total}
      </Typography>

      <TextField
        label="Qty"
        size="small"
        type="number"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        inputProps={{ min: 1, step: 1 }}
        sx={{ width: 90 }}
      />

      <Button
        size="small"
        variant="outlined"
        sx={{ borderColor: "#1976d2", color: "#1976d2" }}
        onClick={() => onCheckIn(qtyNum)}
        disabled={!Number.isInteger(qtyNum) || qtyNum <= 0}
      >
        Check In
      </Button>

      <Button
        size="small"
        variant="outlined"
        sx={{ borderColor: "#1976d2", color: "#1976d2" }}
        onClick={() => onCheckOut(qtyNum)}
        disabled={!Number.isInteger(qtyNum) || qtyNum <= 0}
      >
        Check Out
      </Button>
    </Stack>
  );
}

export default HardwareRow;
