import './App.css'

function App() {

  return (
    <div className='w-fit h-fit mt-[85px] ml-[104px] py-2.5 bg-white rounded-md drop-shadow-lg text-gray-600'>
      <div className='w-[370px] h-[42px] flex justify-between bg-white mt-5 ml-5 py-2 pl-[22px] pr-[22px] whitespace-nowrap'>
        <p className='w-16 h-[18px]'>All pages</p>
        <input type="checkbox" className='w-[25px] h-[25px] radius-md'/>
      </div>
      <div className='w-[370px] px-[15px] py-2.5 gap-2.5 flex items-center justify-center' >
        <hr className="w-[370px] ml-5 border-t border-gray-300 my-2" />
      </div>
      <div className='w-[370px]'>
        <PageComp name='Page 1' />
        <PageComp name='Page 2' />
        <PageComp name='Page 3' />
        <PageComp name='Page 4' />
      </div>
      <div className='w-[370px] px-[15px] py-2.5 gap-2.5 flex items-center justify-center'>
        <hr className="w-[370px] ml-5 border-t border-gray-300 my-2" />
      </div>
      <div className='px-[15px] py-2.5'>
        <button className='w-85 h-10 px-5 py-2.5 gap-2.5 bg-yellow-400 rounded-sm ml-5 hover:bg-yellow-300'>Done</button>
      </div>
    </div>
  )
}

const PageComp = ({name}: {name: string}) => {
  return (
    <div className='w-[370px] h-[42px] flex justify-between bg-white mt-5 ml-5 pl-[22px] pr-[22px] whitespace-nowrap'>
        <p className='w-[45px] h-[18px]'>{name}</p>
        <input type="checkbox" className='w-[25px] h-[25px] radius-md'/>
    </div>
  )
}

export default App
