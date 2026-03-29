import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    // TODO: 실제 로그인 API 연동
    try {
      const response = await fetch("요청지 주소", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        if (data.token) sessionStorage.setItem("token", data.token);
        navigate("/home", { replace: true });
      } else {
        alert(data.message || "로그인에 실패했습니다.");
      }
    } catch (error) {
      console.error("로그인 오류:", error);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <form className="auth-form" onSubmit={handleLogin}>
          <h1 className="auth-brand">On&Off</h1>
          <p className="auth-subtitle">로그인하여 계속하기</p>
          <div className="auth-field">
            <label htmlFor="login-email">이메일</label>
            <input
              type="email"
              id="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>
          <div className="auth-field">
            <label htmlFor="login-password">비밀번호</label>
            <input
              type="password"
              id="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          <button type="submit" className="auth-submit" id="login-button">
            로그인
          </button>
          <p className="auth-footer">
            계정이 없으신가요? <Link to="/signup">회원가입</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

const Signup = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [userNickname, setUserNickname] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (event) => {
    event.preventDefault();

    // 회원가입 처리 로직을 구현합니다.

    // Check if passwords match
    if (password !== confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    // Create payload
    const payload = {
      email: email,
      password: password,
      nickname: userNickname,
      name: username,
      phone: phoneNumber,
      role: role,
    };

    try {
      const response = await fetch(
        "요청지 주소",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (response.status === 201) {
        // Redirect to login.html
        console.log("성공! 이메일주소: " + data.email);
        navigate("/login"); // 로그인 성공시 홈으로 이동합니다.
      } else if (response.status === 400) {
        // Handle error
        alert(`회원가입 실패: ${data.email}`);
      }
    } catch (error) {
      console.error("오류 발생:", error);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--wide">
        <form className="auth-form" onSubmit={handleSignup}>
          <h1 className="auth-brand">On&Off</h1>
          <p className="auth-subtitle">새 계정 만들기</p>

          <div className="auth-field">
            <label htmlFor="email">이메일</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="username">사용자명</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="name"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="nickname">닉네임</label>
            <input
              type="text"
              id="nickname"
              value={userNickname}
              onChange={(e) => setUserNickname(e.target.value)}
              autoComplete="nickname"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="phone-number">전화번호</label>
            <input
              type="tel"
              id="phone-number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              autoComplete="tel"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">비밀번호</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="confirm-password">비밀번호 확인</label>
            <input
              type="password"
              id="confirm-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="role-selection">
            <label>회원 유형</label>
            <div className="role-options">
              <div className="role-option">
                <input
                  type="radio"
                  id="customer"
                  value="user"
                  checked={role === "user"}
                  onChange={() => setRole("user")}
                />
                <label className="auth-radio-label" htmlFor="customer">
                  고객
                </label>
              </div>
              <div className="role-option">
                <input
                  type="radio"
                  id="seller"
                  value="seller"
                  checked={role === "seller"}
                  onChange={() => setRole("seller")}
                />
                <label className="auth-radio-label" htmlFor="seller">
                  판매자
                </label>
              </div>
            </div>
          </div>

          <button type="submit" className="auth-submit" id="signup-button">
            회원가입
          </button>

          <p className="auth-footer">
            이미 회원이신가요? <Link to="/login">로그인</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export { Signup };
export default Login;