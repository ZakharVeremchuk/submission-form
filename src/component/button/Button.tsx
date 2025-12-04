import './Button.css'

interface Button {
    id: string;
    name: string;
    onClick: () => void;
}

export default function Button({id, name, onClick}: Button) {
    return <button type="button" id={id} name={name} onClick={onClick}>{name}</button>
}