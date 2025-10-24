import styled from 'styled-components';
import { useState } from 'react';
import {Login} from './api/user';

function App() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = async (e) =>{
    e.preventDefault()
    if(password.length < 8){
      return alert("비밀번호 최소 8자리 입력해주세요.")
    }
    const loginData = { user_id : email, password}
      const res = await Login(loginData)
      if(res.success){
        alert("성공")
      }else{
        alert(res.message)
      }
    
  }
  

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">로그인</button>
      </Form>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100%;

`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export default App;
