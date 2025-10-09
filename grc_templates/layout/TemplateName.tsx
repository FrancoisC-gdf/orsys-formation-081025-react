import React from 'react';
import style from './TemplateName.module.css'

type TemplateNameProps = {
  children: string|React.ReactElement|Array<string|React.ReactElement>
}

const TemplateName: React.FC<TemplateNameProps> = ({children}) => {
  return (
    <div className={style.TemplateName} data-testid="TemplateName">
      {children}
    </div>
  )
};

export default TemplateName;