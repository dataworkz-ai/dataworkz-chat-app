import React from 'react';
import {Chatbot } from 'dataworkz-chat-app';
import './App.css'
const token = ''
const systemId="";
const llmId="";
const baseUrl = 'https://stage.dataworkz.com/api/qna/v1/systems/';
const enterpriseSearchId = "";
const enterpriseSearchToken = ''
const enterpriseBaseUrl = 'https://stage.dataworkz.com/api/qna/v1/systems/';
const enterpriseMetaDataField = 'type';
const App = () => (
  
  <div>
    <div className='background-div'>
      <div>
        <img
          src="https://www.dataworkz.com/wp-content/uploads/2023/04/cropped-dw_logo-1.png"
          alt="Logo"
        />
      </div>
      <div>
        <div className='rag-div'>
          The fastest path to building a GenAI
          app using Retrieval Augmented Generation (RAG)
        </div>
        <div className='sub-div'>
          Our platform lets your AI teams to rapidly build, deploy, optimize and scale GenAI
          apps without the need to manage infrastructure or learn new developer skills.
        </div>
        <div className='button-div'>
        <Chatbot systemId={systemId} llmId={llmId} token={token} baseUrl={baseUrl} enterpriseSearchId={enterpriseSearchId} enterpriseSearchToken={enterpriseSearchToken}
          enterpriseBaseUrl={enterpriseBaseUrl} enterpriseMetaDataField={enterpriseMetaDataField} />
        </div>
      </div>
    </div>
    
    

  </div>
);

export default App;
