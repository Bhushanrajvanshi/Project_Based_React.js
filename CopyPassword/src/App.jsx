import { useCallback, useEffect, useRef, useState } from 'react'
// import './App.css'

function App() {
  const [password, setPassword] = useState('');
  const [numbersAllowed, setNumbersAllowed] = useState(false);
  const [charactersAllowed, setCharactersAllowed] = useState(false);
  const [length, setLength] = useState(8);

  const copyRef = useRef(null);

  const newPassword = useCallback(() => {
    let letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const characters = '!@#$%&';

    if (numbersAllowed) letters += numbers;
    if (charactersAllowed) letters += characters;

    let genPassword = '';
    for (let i = 1; i <= length; i++) {
      const randomNum = Math.floor(Math.random() * letters.length + 1);
      genPassword += letters[randomNum];
    }
    return setPassword(genPassword);
  }, [numbersAllowed, charactersAllowed, length, setPassword ]);

  useEffect(() => {
    newPassword();
  }, [numbersAllowed, charactersAllowed, length, newPassword]);

  const copyPassword = useCallback(() => {
    // navigator.clipboard.writeText(password);
    window.navigator.clipboard.writeText(password);
    copyRef.current?.select();
    // copyRef.current?.setSelectionRange(0, 5)
  }, [password]);

  return (
    <>
    <div className='flex flex-col items-center w-full h-screen bg-gray-800'>
      <h1 className='text-4xl font-bold text-white'>Password Copied, Project! </h1>
      <div className='w-1/2 bg-gray-600 rounded-2xl mt-8'>
        <div className='flex flex-wrap m-4 p-4 gap-3 bg-gray-800 rounded-md'>
          <div className='flex items-center justify-center rounded-xl w-full'>
            <input type="text" className='text-black w-full p-2 rounded-l-md bg-white outline-none' placeholder='Password'
            value={password}
            readOnly
            onChange={(e) => (setPassword(e.target.value))}
            ref={copyRef} />
            <button className='bg-blue-500 font-bold rounded-r-md p-2 text-white hover:bg-blue-700 duration-200 cursor-pointer'
            onClick={copyPassword}
            >Copy</button>
          </div>

          <div className='text-white'>
            <input type="range" name="length" id="length" min={8} max={100}
            onChange={(e) => (setLength(e.target.value))} className='cursor-pointer'/>
            <label htmlFor="length" className='ml-1' >Length:{`(${length})`}</label>
          </div>

          <div className='text-white ml-5'>
            <input type="checkbox" name="numbers" id="numbers"
            onChange={() => (setNumbersAllowed((prev) => (!prev)))} />
            <label htmlFor="numbers" className='ml-1'>Numbers</label>
          </div>

          <div className='text-white ml-5'>
            <input type="checkbox" name="characters" id="characters"
            onChange={() => (setCharactersAllowed((prev) => (!prev)))} />
            <label htmlFor="characters" className='ml-1'>Characters</label>
          </div>

        </div>
      </div>
    </div>
    </>
  )
}

export default App
