import { M3Box, M3Typography} from "m3r";
import Sidebar from "../src/Components/layout/Sidebar";
import { useEmailContext } from "../src/contexts/EmailContext";
import EmailView from "../src/Components/Views/EmailView";



export default function Home() {
    const {showSubNav, selectedPage} = useEmailContext();
  return (
    <M3Box  className="content-container">
      <Sidebar />

      {/* main content goes here */}
      <M3Box  maxHeight={showSubNav ? 'calc(100vh - 162px)' : 'calc(100vh - 90px)'} width={"calc(100% - 300px)"} sx={{flex: 1, overflow: 'auto'}} >
        {
          selectedPage === "inbox" && (
            <EmailView />
          )
        }
        {
          selectedPage === "settings" && (
            <M3Box className="flex items-center justify-center h-full">
              <M3Typography variant="headlineMedium">Settings Page - Under Construction</M3Typography>
            </M3Box>
            
          )
        }
      </M3Box>
    </M3Box> 
  );
}