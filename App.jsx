import { InstantSearch, Chat } from 'react-instantsearch'
import algoliasearch from 'algoliasearch/lite'
import './App.css'

// Your Algolia credentials
const APP_ID = 'I2WQZMGTDK'
const API_KEY = '5489bcd566d067b9e4c33317b3d5adc4'
const AGENT_ID = '0d1ac97e-6af7-41a7-a121-10d4f0d2469b'

// Create Algolia search client
const searchClient = algoliasearch(APP_ID, API_KEY)

function App() {
  return (
    <div className="chat-container">
      <div className="header">
        <h1>Dr Vignesh Narayan R's Skin AI Assistant</h1>
        <p>Hello! Type your skin type, weather and skin condition in the message box below e.g., Dry skin in winter with eczema... and I will recommend product ingredients that suits you.</p>
      </div>
      
      <div className="chat-wrapper">
        <InstantSearch
          searchClient={searchClient}
          indexName="dermatology_rules"
        >
          <Chat
            agentId={AGENT_ID}
            placeholder="e.g., Dry skin in winter with eczema..."
            initialMessages={[
              {
                role: 'assistant',
                content: "Hello! I am Dr. Vignesh's virtual assistant. I can recommend product ingredients based on your skin type, weather, and medical history."
              }
            ]}
          />
        </InstantSearch>
      </div>
    </div>
  )
}

export default App
