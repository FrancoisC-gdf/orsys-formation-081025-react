import React, { useEffect, useState } from "react";
import style from "./MemeForm.module.css";
import Button from "../../ui/Button/Button";
import { emptyMeme } from "orsys-tjs-meme";
import store from "../../../store/store";
import { saveMeme } from "../../../services/fetch";

const MemeForm = ({ images, meme, setMeme, saveMeme }) => {
  const onFormInputChange = (evt, type) => {
    const newState = { ...meme };
    const realType = type ?? evt.target.type;
    switch (realType) {
      case "number":
        newState[evt.target.name] = parseInt(evt.target.value);
        break;
      case "checkbox":
        newState[evt.target.name] = evt.target.checked;
        break;
      default:
        newState[evt.target.name] = evt.target.value;
        break;
    }
    setMeme(newState);
  };

  return (
    <div className={style.MemeForm}>
      <form
        onSubmit={async (evt) => {
          evt.preventDefault();
          try {
            await saveMeme(meme);
          } catch (err) {
            console.error("Save failed:", err);
          }
        }}
      >
        <label htmlFor="titre">
          <h1>Titre</h1>
        </label>
        <br />
        <input
          name="titre"
          id="titre"
          value={meme.titre}
          onChange={onFormInputChange}
        />
        <hr />
        <label htmlFor="imageId">
          <h2>Image</h2>
        </label>
        <br />
        <select
          name="imageId"
          id="imageId"
          value={meme.imageId}
          onChange={(evt) => onFormInputChange(evt, "number")}
        >
          {images &&
            images.map((img, i) => (
              <option key={`option ${i}`} value={img.id}>
                {img.name}
              </option>
            ))}
          {!images && <option value="-1">No image</option>}
        </select>
        <hr />
        <label htmlFor="text">
          <h2>texte</h2>
        </label>
        <br />
        <input
          name="text"
          id="text"
          type="text"
          value={meme.text}
          onChange={onFormInputChange}
        />
        <br />
        <label htmlFor="x">
          <h2 style={{ display: "inline" }}>x :</h2>
        </label>
        <input
          className={style.smallNumber}
          name="x"
          id="x"
          type="number"
          value={meme.x}
          onChange={onFormInputChange}
        />
        <label htmlFor="y">
          <h2 style={{ display: "inline" }}>y :</h2>
        </label>
        <input
          className={style.smallNumber}
          name="y"
          id="y"
          type="number"
          value={meme.y}
          onChange={onFormInputChange}
        />
        <hr />
        <br />
        <h2>Decorations</h2>
        <label htmlFor="color">
          <h2 style={{ display: "inline" }}>color :</h2>
        </label>
        <input
          name="color"
          id="color"
          type="color"
          value={meme.color}
          onChange={onFormInputChange}
        />
        <br />
        <label htmlFor="fontSize">
          <h2 style={{ display: "inline" }}>font-size :</h2>
        </label>
        <input
          className={style.smallNumber}
          name="fontSize"
          id="fontSize"
          type="number"
          min="0"
          value={meme.fontSize}
          onChange={(evt) => onFormInputChange(evt, "number")}
        />
        px
        <br />
        <label htmlFor="fontWeight">
          <h2 style={{ display: "inline" }}>font-weight :</h2>
        </label>
        <input
          className={style.smallNumber}
          name="fontWeight"
          id="fontWeight"
          type="number"
          min="100"
          step="100"
          max="900"
          value={meme.fontWeight}
          onChange={(evt) => onFormInputChange(evt, "any")}
        />
        <br />
        <input
          name="underline"
          id="underline"
          type="checkbox"
          checked={meme.underline}
          onChange={onFormInputChange}
        />
        &nbsp;
        <label htmlFor="underline">
          <h2 style={{ display: "inline" }}>underline</h2>
        </label>
        &nbsp;<h2 style={{ display: "inline" }}>/</h2>&nbsp;
        <label htmlFor="italic">
          <h2 style={{ display: "inline" }}>italic</h2>
        </label>
        &nbsp;
        <input
          name="italic"
          id="italic"
          type="checkbox"
          checked={meme.italic}
          onChange={onFormInputChange}
        />
        <hr />
        <br />
        <Button type="reset" bgColor="tomato">
          Reset
        </Button>
        <Button type="submit" bgColor="skyblue">
          Save
        </Button>
      </form>
    </div>
  );
};

export default MemeForm;
