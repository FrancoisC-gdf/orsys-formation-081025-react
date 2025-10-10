import React from "react";
import { MemeSVGViewer as UnconnectedMemeSVGViewer } from "orsys-tjs-meme";
import { useSelector } from "react-redux";

const MemeSvgViewer = (props) => {
  const images = useSelector((storeState) => storeState.ressources.images);
  const current = useSelector((storeState) => storeState.current.meme);

  return (
    <UnconnectedMemeSVGViewer
      {...props}
      basePath=""
      meme={current}
      image={images.find((i) => i.id === current.imageId)}
    />
  );
};
export default MemeSvgViewer;
