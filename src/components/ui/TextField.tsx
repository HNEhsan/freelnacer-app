import type React from "react"

type TextFieldProps = {
    label: string;
    name: string;
    value: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
}

export const TextFiled = ({ label, name, value, onChange, ...rest }: TextFieldProps): React.ReactElement => {
    return (
        <>
            <label htmlFor={name} className="text-gray-400 text-sm">{label}</label>
            <input id={name}
                className="textField__input"
                type="text"
                autoComplete="off"
                value={value}
                onChange={onChange}
                {...rest}
            />
        </>
    )
}

