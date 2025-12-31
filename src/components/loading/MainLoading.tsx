import { CircularProgress } from "@mui/material";

export default function MainLoading() {
  return (
    <div
      style={{
        position: "relative",
        height: "calc(100vh - 80px)",
      }}
    >
      <CircularProgress
        size="3rem"
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "100%",
          transform: "translate(-50%, -50%)",
        }}
      />
    </div>
  );
}
