//import { useEmailContext } from '../../contexts/EmailContext';
import { M3Box, M3Typography } from 'm3r';
import NavBar from '../Layout/NavBar';


const EmailView = () => {
 // const { selectedEmail, getHeader, getEmailBody } = useEmailContext();

  return (
    <M3Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, padding: 0, height: '100%'}}>
      <NavBar/>
      <M3Box>
        <M3Typography variant="headlineMedium">Welcome to Nano-Client</M3Typography>
       
      </M3Box>

      
    </M3Box>
  );
};

export default EmailView;