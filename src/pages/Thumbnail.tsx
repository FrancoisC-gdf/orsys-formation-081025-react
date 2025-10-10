import MemeSvgViewer from "../components/ui/MemeSVGViewer/MemeSVGViewer.store";
import { useEffect, useState } from "react";
import store, { type RootState } from "../store/store";
import type { ImageInterface, MemeInterface } from "orsys-tjs-meme";
import style from "./Thumbnail.module.css";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

const Thumbnail = () => {
  const memes = useSelector((s: RootState) => s.ressources.memes);
  const images = useSelector((s: RootState) => s.ressources.images);
  const navigate = useNavigate();

  console.log("images", images);

  return (
    <>
      <div className={style.MemeThumbnail}>
        {" "}
        {memes &&
          memes.map((meme) => {
            return ( <div onClick={async () => navigate(`/Editor/${meme.id}`)} style={{cursor: "pointer"}}>
            
              <MemeSvgViewer
                basePath=""
                meme={meme}
                image={images.find((i) => i.id === meme.imageId)}
              />
            </div>
            );
          })}
      </div>
    </>
  );
};

export default Thumbnail;
