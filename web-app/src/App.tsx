import { useMemo, useState } from 'react';
import {
  Bell,
  ChevronDown,
  CircleHelp,
  Hash,
  Heart,
  Menu,
  MoreHorizontal,
  Paperclip,
  Plus,
  Search,
  SendHorizontal,
  Smile,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import './App.css';

function App(): React.ReactElement {
  const [activeChannel, setActiveChannel] = useState('project-quantum');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      name: 'Maya Chen',
      initials: 'MC',
      color: 'coral',
      time: '9:42 AM',
      text: 'Good morning team — I’ve pulled together the latest direction for the launch. The visual system is feeling much more cohesive now.',
    },
    {
      name: 'Noah Williams',
      initials: 'NW',
      color: 'blue',
      time: '9:47 AM',
      text: 'Love the new gradients. I added the motion explorations to the Figma file too.',
      attachment: 'Quantum motion studies.fig',
    },
    {
      name: 'You',
      initials: 'YO',
      color: 'lime',
      time: '10:02 AM',
      text: 'Amazing work. Let’s make sure the interface still feels calm while the product is doing something extraordinary.',
    },
    {
      name: 'Elena Rossi',
      initials: 'ER',
      color: 'lavender',
      time: '10:14 AM',
      text: 'Agreed. I’m refining the empty states and will share a pass before lunch.',
      reaction: '3',
    },
  ]);
  const [showDetails, setShowDetails] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);

  const channelTitle = useMemo(
    () => activeChannel.replace('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
    [activeChannel],
  );

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages((current) => [
      ...current,
      { name: 'You', initials: 'YO', color: 'lime', time: 'Now', text: message.trim() },
    ]);
    setMessage('');
  };

  return (
    <div className="quantum-app">
      <aside className="sidebar">
        <div className="brand-row">
          <div className="brand-mark"><span>Q</span></div>
          <button className="workspace-name">Quantum <ChevronDown size={15} /></button>
          <button className="sidebar-menu"><Menu size={19} /></button>
        </div>

        <button className="new-message"><Plus size={18} /> New message</button>
        <nav className="main-nav" aria-label="Workspace navigation">
          <button><span className="nav-icon home-icon">⌂</span> Home</button>
          <button><Search size={18} /> Search</button>
          <button><Bell size={18} /> Activity <span className="notification-dot" /></button>
          <button><CircleHelp size={18} /> Help</button>
        </nav>

        <div className="sidebar-section">
          <div className="section-heading"><span>CHANNELS</span><button aria-label="Add channel"><Plus size={16} /></button></div>
          {[
            ['project-quantum', '12'],
            ['design', ''],
            ['engineering', ''],
            ['random', ''],
          ].map(([channel, count]) => (
            <button
              key={channel}
              className={`channel-link ${activeChannel === channel ? 'active' : ''}`}
              onClick={() => setActiveChannel(channel)}
            >
              <Hash size={17} /> {channel} {count && <span className="unread">{count}</span>}
            </button>
          ))}
        </div>

        <div className="sidebar-section direct-messages">
          <div className="section-heading"><span>DIRECT MESSAGES</span><button aria-label="Add direct message"><Plus size={16} /></button></div>
          <button className="person-link"><span className="person-avatar peach">M</span> Maya Chen <i /></button>
          <button className="person-link"><span className="person-avatar violet">N</span> Noah Williams <i /></button>
          <button className="person-link"><span className="person-avatar yellow">E</span> Elena Rossi</button>
        </div>

        <div className="user-card">
          <div className="person-avatar lime">S</div>
          <div><strong>Sam Taylor</strong><span>Available</span></div>
          <MoreHorizontal size={19} />
        </div>
      </aside>

      <main className="conversation">
        <header className="conversation-header">
          <div>
            <div className="title-row"><Hash size={23} /><h1>{channelTitle}</h1><span className="private-badge">Public</span></div>
            <p>A little space for big ideas</p>
          </div>
          <div className="header-actions">
            <button className="member-button"><span className="mini-avatars"><b>MC</b><b>NW</b><b>ER</b></span><span>14</span><Users size={17} /></button>
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search messages"><Search size={20} /></button>
            <button onClick={() => setShowDetails(!showDetails)} aria-label="Toggle channel details"><MoreHorizontal size={21} /></button>
          </div>
        </header>

        {searchOpen && <div className="search-panel"><Search size={17} /><input autoFocus placeholder="Search in this channel" /><button onClick={() => setSearchOpen(false)}><X size={17} /></button></div>}

        <section className="message-list">
          <div className="date-divider"><span>Today</span></div>
          {messages.map((item, index) => (
            <article className="message" key={`${item.name}-${index}`}>
              <div className={`avatar ${item.color}`}>{item.initials}</div>
              <div className="message-content">
                <div className="message-meta"><strong>{item.name}</strong><time>{item.time}</time></div>
                <p>{item.text}</p>
                {item.attachment && <div className="file-card"><div className="file-icon">✦</div><div><strong>{item.attachment}</strong><span>Figma file · 6.2 MB</span></div><button>View</button></div>}
                {item.reaction && <button className="reaction"><Heart size={13} fill="currentColor" /> {item.reaction}</button>}
              </div>
            </article>
          ))}
        </section>

        <div className="composer-wrap">
          <div className="composer">
            <button aria-label="Attach a file"><Plus size={20} /></button>
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
              placeholder={`Message #${activeChannel}`}
            />
            <button aria-label="Add emoji"><Smile size={20} /></button>
            <button aria-label="Attach a file"><Paperclip size={19} /></button>
            <button className="send-button" onClick={sendMessage} aria-label="Send message"><SendHorizontal size={19} /></button>
          </div>
          <p><Sparkles size={14} /> Quantum keeps your conversations private and secure.</p>
        </div>
      </main>

      {showDetails && <aside className="details-panel">
        <div className="details-title"><h2>Channel details</h2><button onClick={() => setShowDetails(false)}><X size={18} /></button></div>
        <div className="channel-illustration"><div className="orb orb-one" /><div className="orb orb-two" /><span>#</span></div>
        <h3>{channelTitle}</h3>
        <p className="details-description">The central space for everything Quantum. Share progress, questions, and moments of brilliance.</p>
        <div className="details-links">
          <button><Users size={18} /><span>Members</span><strong>14</strong></button>
          <button><Paperclip size={18} /><span>Shared media</span><strong>8</strong></button>
          <button><Bell size={18} /><span>Notifications</span><strong>On</strong></button>
        </div>
        <div className="pinned">
          <div className="subheading">PINNED</div>
          <div className="pin-card"><div className="avatar coral small">MC</div><div><strong>Launch principles</strong><span>Shared by Maya · Jun 12</span></div></div>
        </div>
      </aside>}
    </div>
  );
}

export default App;
