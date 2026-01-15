import { useState, useRef } from 'react';
import Header from './components/header/Header';
import IntroSection from './components/IntroSection';
import ProgressSection from './components/ProgressSection';
import PledgeSection from './components/pledge-section/PledgeSection';
import BackingModal from './components/modals/BackingModal';
import CompletionModal from './components/modals/CompletionModal';
import './App.css';

function App() {
  const [rewards, setRewards] = useState([{
    name: 'Bamboo Stand',
    price: 25,
    description: `You get an ergonomic stand made of natural bamboo. You've helped us launch our promotional campaign, and you'll be added to a special Backer member list.`,
    amountLeft: 101
  }, {
    name: 'Black Edition Stand',
    price: 75,
    description: `You get a Black Special Edition computer stand and a personal thank you. You'll be added to our Backer member list. Shipping is included.`,
    amountLeft: 64
  }, {
    name: 'Mahogany Special Edition',
    price: 200,
    description: `You get two Special Edition Mahogany stands, a Backer T-Shirt, and a personal thank you. You'll be added to our Backer member list. Shipping is included.`,
    amountLeft: 0
  }]);

  const [money, setMoney] = useState(89914);
  const [backers, setBackers] = useState(5007);

  const [selected, setSelected] = useState(null); 
  const backingModalRef = useRef();
  const completionModalRef = useRef();

  return (
    <>
      <title>Crowdfunding Product Page</title>

      <Header />

      <main>
        <IntroSection backingModalRef={backingModalRef} />
        <ProgressSection money={money} backers={backers} />
        <PledgeSection 
          rewards={rewards} 
          setSelected={setSelected}
          backingModalRef={backingModalRef} 
        />
        <BackingModal 
          rewards={rewards} setRewards={setRewards}
          selected={selected} setSelected={setSelected}
          backingModalRef={backingModalRef}
          completionModalRef={completionModalRef}
          setMoney={setMoney} setBackers={setBackers}
        />
        <CompletionModal 
          completionModalRef={completionModalRef}
        />
      </main>
    </>
  )
}

export default App;