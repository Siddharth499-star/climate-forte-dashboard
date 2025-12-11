import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import axios from "axios";

const AUTH_ME_ENDPOINT = `${import.meta.env.VITE_BASE_URL}/v1/auth/me`;

function getTokenFromUrl(search, hash) {
  // Prefer query param ?access_token=...
  const params = new URLSearchParams(search);
  if (params.get("access_token")) return params.get("access_token");

  // Support fragment like #access_token=...
  if (hash) {
    const h = hash.startsWith("#") ? hash.slice(1) : hash;
    const hashParams = new URLSearchParams(h);
    return hashParams.get("access_token");
  }
  return null;
}

export default function AuthSuccess() {
  const navigate = useNavigate();
  const { search, hash } = useLocation();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const accessToken = getTokenFromUrl(search, hash);

    if (!accessToken) {
      setError("No access_token found in URL.");
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await axios.get(AUTH_ME_ENDPOINT, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          // optional: adjust timeout if needed
          timeout: 10000,
        });

        // assuming API returns user object in res.data.data or res.data.user — adjust if different
        const user = res.data?.data ?? res.data?.user ?? res.data;

        // store token & user in localStorage
        localStorage.setItem("access_token", accessToken);
        localStorage.setItem("user", JSON.stringify(user));

        // navigate to dashboard
        navigate("/dashboard", { replace: true });
      } catch (err: any) {
        console.error("Auth success -> fetch user failed:", err);
        const msg =
          err.response?.data?.message ??
          err.message ??
          "Failed to fetch user from auth endpoint.";
        setError(msg);
        setLoading(false);
      }
    };

    fetchUser();
  }, [search, hash, navigate]);

  if (loading) return <div>Authorizing... please wait.</div>;
  if (error)
    return (
      <div>
        <h3>Auth error</h3>
        <p>{error}</p>
        <p>
          Make sure the backend at <code>http://192.168.6.79:3000</code> is
          reachable and allows CORS from this frontend origin.
        </p>
      </div>
    );

  return null; // should never render because navigate happens on success
}
