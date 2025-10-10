import React from "react";
import UnconnectedMemeForm from "./MemeForm";
import { useDispatch, useSelector } from "react-redux";
import update from "../../../store/current";
import { saveMeme } from "../../../store/asyncCaller";

const MemeForm = (props) => {
  const images = useSelector((storeState) => storeState.ressources.images);
  const current = useSelector((storeState) => storeState.current.meme);
  const dispatch = useDispatch();
  return (
    <UnconnectedMemeForm
      {...props}
      images={images}
      meme={current}
      setMeme={(newMeme) => {
        // const action=update(newMeme);
        const action = { type: "current/update", payload: newMeme };
        dispatch(action);
      }}
      saveMeme={(newMeme) => {
        // const action = update(newMeme);
        // const action = { type: "current/save", payload: newMeme };
        dispatch(saveMeme(newMeme));
      }}
    />
  );
};

export default MemeForm;
