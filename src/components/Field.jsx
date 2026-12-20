import { useState } from 'react';
import { Eye, EyeOff } from './Icons';

const Field = ({ icon: Icon, label, type = 'text', ...rest }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <span className="field__box">
        {Icon && <Icon width={18} height={18} />}
        <input type={isPassword && show ? 'text' : type} {...rest} />
        {isPassword && (
          <button type="button" className="field__eye" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
            {show ? <EyeOff width={18} height={18} /> : <Eye width={18} height={18} />}
          </button>
        )}
      </span>
    </label>
  );
};

export default Field;
