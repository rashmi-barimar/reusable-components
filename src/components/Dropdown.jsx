import { useState, useEffect, useRef } from 'react';
import { GoChevronDown } from "react-icons/go";
import Panel from './Panel';
const Dropdown = ({options, onChange, value}) => {
    const [isOpen, setIsOpen] = useState(false);
    const divEl = useRef();
    useEffect(() => {
        const handleClick = (event) => {
            if(!divEl.current){
                return;
            }
            if(!divEl.current.contains(event.target)){
                setIsOpen(false);
            }
        }
        document.addEventListener('click',handleClick);

        return (
            () => {
                document.removeEventListener('click',handleClick);
            }
        )

    },[])
    const handleClick = () => {
        setIsOpen(!isOpen)
    }
    const handleOptionClick = (option) => {
        setIsOpen(false);
        onChange(option)
    }
    const renderList = options.map((option)=> {
        return (
            <div className="hover:bg-sky-100 p-1 rounded cursor-pointer" key={option.value} onClick={()=>handleOptionClick(option)}>{option.label}</div>       
        )
    })
    return (
        <div ref={divEl} className="relative w-48">
            <Panel className="flex justify-between items-center cursor-pointer" onClick={handleClick}>{ value?.label || 'Select...'}<GoChevronDown/></Panel>
            { isOpen && <Panel className="absolute top-full">{ renderList }</Panel>}
        </div>
    )
}
export default Dropdown;
