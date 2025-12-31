import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useRef,
} from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "../utils/Api";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [accessToken, setAccessToken] = useState(localStorage.getItem("accessToken"));
  const [agentAccessToken, setAgentAccessToken] = useState(localStorage.getItem("agentAccessToken"));
  const [refreshToken, setRefreshToken] = useState(
    localStorage.getItem("refreshToken") || localStorage.getItem("agentRefreshToken")
  );

  const [userRole, setUserRole] = useState(() => {
    if (localStorage.getItem("accessToken")) return "admin";
    if (localStorage.getItem("agentAccessToken")) return "agent";
    return null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem("accessToken") || !!localStorage.getItem("agentAccessToken");
  });

  // -----------------------
  // Admin Login
  // -----------------------
  const adminLogin = async (access, refresh) => {
    try {
      jwtDecode(access); // Just to validate token
      localStorage.setItem("accessToken", access);
      localStorage.setItem("refreshToken", refresh);
      setAccessToken(access);
      setRefreshToken(refresh);
      setUserRole("admin");
      setIsAuthenticated(true);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error("Admin login error:", err);
    }
  };

  // -----------------------
  // Agent Login
  // -----------------------
  const agentLogin = async (access, refresh) => {
    try {
      const decoded = jwtDecode(access);
      const userId = decoded.user_id;

      // Using centralized API helper for consistency
      const userRes = await api.get(`/users/${userId}/`, {
        headers: {
          Authorization: access.startsWith("Bearer ")
            ? access
            : `Bearer ${access}`,
        },
      });

      const userData = userRes.data;
      const userType = userData.profile?.type;

      if (!["agent", "subagent"].includes(userType)) {
        throw new Error("Unauthorized agent access");
      }

      localStorage.setItem("agentAccessToken", access);
      localStorage.setItem("agentRefreshToken", refresh);
      setAgentAccessToken(access);
      setRefreshToken(refresh);
      setUserRole("agent");
      setIsAuthenticated(true);
      navigate("/agent/profile");
    } catch (err) {
      console.error("Agent login error:", err);
      logout();
    }
  };

  // -----------------------
  // Logout Function
  // -----------------------
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("agentAccessToken");
    localStorage.removeItem("agentRefreshToken");
    setAccessToken(null);
    setAgentAccessToken(null);
    setRefreshToken(null);
    setIsAuthenticated(false);
    setUserRole(null);
    navigate("/login");
  };

  // -----------------------
  // Idle Timeout Config
  // -----------------------
  const DISABLE_IDLE = import.meta.env.VITE_DISABLE_IDLE_LOGOUT === "true";
  const IDLE_TIMEOUT_MIN =
    parseInt(import.meta.env.VITE_IDLE_TIMEOUT_MINUTES) || 60; // minutes
  const LOGOUT_GRACE_SEC =
    parseInt(import.meta.env.VITE_IDLE_LOGOUT_GRACE_SECONDS) || 300; // seconds

  const [showIdleModal, setShowIdleModal] = useState(false);
  const idleTimer = useRef(null);
  const logoutTimer = useRef(null);

  // Reset Idle Timer
  const resetIdleTimer = () => {
    if (DISABLE_IDLE) return;
    clearTimeout(idleTimer.current);
    clearTimeout(logoutTimer.current);
    setShowIdleModal(false);

    idleTimer.current = setTimeout(() => {
      setShowIdleModal(true);
      logoutTimer.current = setTimeout(() => {
        logout();
      }, LOGOUT_GRACE_SEC * 1000);
    }, IDLE_TIMEOUT_MIN * 60 * 1000);
  };

  const handleUserAction = () => {
    if (isAuthenticated) resetIdleTimer();
  };

  const handleIdleModalConfirm = () => resetIdleTimer();

  // -----------------------
  // Effect: Idle Timer Setup
  // -----------------------
  useEffect(() => {
    if (isAuthenticated) {
      resetIdleTimer();
      window.addEventListener("mousemove", handleUserAction);
      window.addEventListener("keydown", handleUserAction);
      window.addEventListener("click", handleUserAction);

      return () => {
        window.removeEventListener("mousemove", handleUserAction);
        window.removeEventListener("keydown", handleUserAction);
        window.removeEventListener("click", handleUserAction);
        clearTimeout(idleTimer.current);
        clearTimeout(logoutTimer.current);
      };
    }
  }, [isAuthenticated]);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        agentAccessToken,
        refreshToken,
        isAuthenticated,
        userRole,
        adminLogin,
        agentLogin,
        logout,
      }}
    >
      {children}

      {/* Idle Timeout Modal */}
      <Modal show={showIdleModal} onHide={handleIdleModalConfirm} centered>
        <Modal.Header closeButton>
          <Modal.Title>Are you still there?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          You've been inactive for a while. You will be logged out soon if no
          action is taken.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleIdleModalConfirm}>
            Stay Logged In
          </Button>
          <Button variant="danger" onClick={logout}>
            Logout Now
          </Button>
        </Modal.Footer>
      </Modal>
    </AuthContext.Provider>
  );
};