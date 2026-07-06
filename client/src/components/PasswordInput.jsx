import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

/**
 * PasswordInput
 * -------------
 * A text input styled like the rest of the form fields, with an eye icon
 * that toggles between masked and plain-text password visibility.
 */
const PasswordInput = ({ label, value, onChange, placeholder, name, autoComplete }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      {label && (
        <label className="label-text" htmlFor={name}>
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={name}
          name={name}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="input-field pr-11"
          required
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
          aria-label={visible ? 'Hide password' : 'Show password'}
          tabIndex={-1}
        >
          {visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
