import './Field.css'

interface Field {
   type: string;
   id: string;
   name: string;
   minlength?: number;
   maxlength?: number;
   onChangeValue: (value: string) => void;
   value: string; 
}

export default function Field({ type, id, name, minlength, maxlength, onChangeValue, value }: Field) {
    return (
        <>
            <div className="field">
            <input type={type} 
                id={id} 
                name={name} 
                minLength={minlength} 
                maxLength={maxlength}
                value={value}
                onChange={(e) => onChangeValue(e.target.value)}
                placeholder={name}
                autoComplete="new-off"/>
            </div>
        </>
    )
}