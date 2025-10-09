import React from 'react';
import style from './FlexHGrow3.module.css'

type FlexHGrow3Props = {
  children: string|React.ReactElement|Array<string|React.ReactElement>
}

const FlexHGrow3: React.FC<FlexHGrow3Props> = ({children}) => {
  return (
    <div className={style.FlexHGrow3} data-testid="FlexHGrow3">
      {children}
    </div>
  )
};

export default FlexHGrow3;