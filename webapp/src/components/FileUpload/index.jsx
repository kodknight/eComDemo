import "./fileUpload.scss";
import { useState } from "react";

const FileUpload = ({value,onChange=null,...rest}) => {
  const [fileName,setFileName]=useState(value)
  const onChangeWrapper = (changeEvent) => {
    const fileMetadata = changeEvent.target.files[0];
    setFileName(fileMetadata.name)
    onChange(fileMetadata);
    
  };
  return (
    <div role="input">
      <input type="file" onChange={onChangeWrapper} {...rest} />
      <span>{fileName}</span>
    </div>
  );
};

export default FileUpload;
