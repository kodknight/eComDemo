import "./titledPane.scss"
export const TitledPane = ({header,desc,className="",children} )=> {
  return (
    <div className={`titled-pane ${className}`}>
      <header>
        <h1>{header}</h1>
        {desc&&<p>{desc}</p>}
      </header>

      <main className="content">
        {children}
      </main>
    </div>
  );
};
