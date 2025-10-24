import styled from 'styled-components';
import { useState } from 'react';
import {Login} from './api/user';

function App() {
  const [isLoding, setisLoding] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = async (e) =>{
    e.preventDefault()
    setisLoding(true);
    if(password.length < 8){
        alert("비밀번호 최소 8자리 입력해주세요.")
        setisLoding(false)
        return
      
    }
    try{
      
      const loginData = { user_id : email, password}
      const res = await Login(loginData)
      if(res.success){
        alert("성공")
      }else{
        alert(res.message)
      }
    }catch (error){
      alert("로그인 중 오류가 발생했습니다.")
    }finally{
      setisLoding(false)
    }
  }
  

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button lodingType={isLoding} type="submit">로그인</Button>
      </Form>
    </Container>
  );
}

const Button = styled.button`
  cursor: pointer;
  background-color: red;
  ${({lodingType}) => lodingType ? `
    opacity: 0.6;
    pointer-events: none;
  ` : ''}
`;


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
