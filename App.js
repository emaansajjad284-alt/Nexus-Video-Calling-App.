import React from 'react';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

function App() {
  const myMeeting = async (element) => {
    // Ye temporary test IDs hain
    const appID = 12345678; 
    const serverSecret = "8f1f7c5853254b69566f7fc24cb1046";
    const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID, 
        serverSecret, 
        "nexus-room-123",  
        Date.now().toString(),  
        "Emaan"
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
        container: element,
        scenario: {
         mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        showScreenSharingButton: true,
    });
  };

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ 
        padding: '15px', 
        background: '#1a1a1a', 
        color: 'white', 
        textAlign: 'center',
        fontSize: '20px',
        fontWeight: 'bold'
      }}>
        Nexus Project - Week 2 Video Call ✅
      </div>
      <div 
        ref={myMeeting} 
        style={{ width: '100%', height: 'calc(100vh - 60px)' }}
      ></div>
    </div>
  );
}

export default App;