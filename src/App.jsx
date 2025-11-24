import { useState } from 'react'
import Dropdown from './components/Dropdown';

const DropdownPage = () => {
  const options = [
    {label:'Red',value:'red'},
    {label:'Green',value:'green'},
    {label:'Blue',value:'blue'},
  ];
  const [selectedOption, setSelectedOption] = useState(null);
  const handleClick = (option) => {
    setSelectedOption(option)
  }
  return ( 
    <Dropdown onChange={handleClick} options={options} value={selectedOption}/>
  )
}
export default DropdownPage;
 