import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { RootState } from "../store";
import { clearMessage } from "../reducers/notificationReducer";

export default function Notification() {
  const message = useSelector((state: RootState) => state.notification);
  const dispatch = useDispatch();

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => dispatch(clearMessage()), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  if (!message) return null;

  return (
    <div style={{ background: "lightgreen", padding: "10px", margin: "10px 0" }}>
      {message}
    </div>
  );
}
