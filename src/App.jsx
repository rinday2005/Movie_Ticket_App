import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/Header';
import Body from './components/Body';

const App = () => {
    return (
        <div>
            <Header />
            <div>
                <Body />
            </div>
        </div>
    );
};

export default App;
