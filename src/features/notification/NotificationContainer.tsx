import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { removeNotification } from "./notificationSlice";
import { motion, AnimatePresence } from "framer-motion";
import {
  Paper,
  Typography,
  IconButton,
  Stack,
  LinearProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import InfoIcon from "@mui/icons-material/Info";
import WarningIcon from "@mui/icons-material/Warning";


const getStyles = (type: string) => {
  switch (type) {
    case "success":
      return { color: "#22c55e", icon: <CheckCircleIcon /> };
    case "error":
      return { color: "#ef4444", icon: <ErrorIcon /> };
    case "info":
      return { color: "#3b82f6", icon: <InfoIcon /> };
    case "warning":
      return { color: "#f59e0b", icon: <WarningIcon /> };
    default:
      return { color: "#64748b", icon: null };
  }
};

const NotificationContainer = () => {
  const notifications = useAppSelector(
    (state) => state.notification.notifications
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    const timers = notifications.map((n) =>
      setTimeout(() => {
        dispatch(removeNotification(n.id));
      }, n.duration || 3000)
    );

    return () => timers.forEach(clearTimeout);
  }, [notifications, dispatch]);

  return (
    <Stack
      spacing={2}
      sx={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        width: 340,
      }}
    >
      <AnimatePresence>
        {notifications.map((n) => {
          const { color, icon } = getStyles(n.type);

          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.95 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.25 }}
            >
              <Paper
                elevation={0}
                sx={{
                  backdropFilter: "blur(10px)",
                  background: "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(0,0,0,0.05)",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                  borderRadius: "14px",
                  overflow: "hidden",
                }}
              >
                {/* Content */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "14px 16px",
                  }}
                >
                  {/* Icon */}
                  <div
                    style={{
                      marginRight: "12px",
                      color,
                      display: "flex",
                    }}
                  >
                    {icon}
                  </div>

                  {/* Text */}
                  <Typography
                    variant="body2"
                    sx={{
                      flexGrow: 1,
                      fontWeight: 500,
                      color: "#1e293b",
                    }}
                  >
                    {n.message}
                  </Typography>

                  {/* Close */}
                  <IconButton
                    size="small"
                    onClick={() => dispatch(removeNotification(n.id))}
                    sx={{
                      opacity: 0.6,
                      "&:hover": { opacity: 1 },
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </div>

                {/* Progress Bar */}
                <LinearProgress
                  variant="determinate"
                  value={100}
                  sx={{
                    height: "3px",
                    backgroundColor: "rgba(0,0,0,0.05)",
                    "& .MuiLinearProgress-bar": {
                      backgroundColor: color,
                      animation: "progressShrink linear forwards",
                      animationDuration: `${n.duration || 3000}ms`,
                    },
                    "@keyframes progressShrink": {
                      from: { transform: "translateX(0%)" },
                      to: { transform: "translateX(-100%)" },
                    },
                  }}
                />
              </Paper>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </Stack>
  );
};

export default NotificationContainer;