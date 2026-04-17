window.LeftSidebar = function LeftSidebar({ openSections, toggleSection }) {
  return (
    <div className="w3-col m3">
      <div className="w3-card w3-round w3-white">
        <div className="w3-container">
          <h4 className="w3-center">Sahara</h4>
          <p className="w3-center">
            <img
              src="https://www.w3schools.com/w3images/avatar3.png"
              className="w3-circle"
              style={{ height: "106px", width: "106px" }}
              alt="Avatar"
            />
          </p>
          <hr />
          <p>
            <i className="fa fa-pencil fa-fw w3-margin-right w3-text-red"></i>
            Disenador UI
          </p>
          <p>
            <i className="fa fa-home fa-fw w3-margin-right w3-text-red"></i>
            Medellin, CO
          </p>
          <p>
            <i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-red"></i>
            1 Junio, 1996
          </p>
        </div>
      </div>
      <br />

      <div className="w3-card w3-round">
        <div className="w3-white">
          <button
            onClick={() => toggleSection("Demo1")}
            className={`w3-button w3-block w3-light-grey w3-left-align ${
              openSections.Demo1 ? "w3-red" : ""
            }`}
          >
            <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> Mis grupos
          </button>
          <div className={`${openSections.Demo1 ? "w3-show" : "w3-hide"} w3-container`}>
            <p>Grupo de React Colombia</p>
          </div>

          <button
            onClick={() => toggleSection("Demo2")}
            className={`w3-button w3-block w3-light-grey w3-left-align ${
              openSections.Demo2 ? "w3-red" : ""
            }`}
          >
            <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> Mis eventos
          </button>
          <div className={`${openSections.Demo2 ? "w3-show" : "w3-hide"} w3-container`}>
            <p>Meetup Frontend este viernes</p>
          </div>

          <button
            onClick={() => toggleSection("Demo3")}
            className={`w3-button w3-block w3-light-grey w3-left-align ${
              openSections.Demo3 ? "w3-red" : ""
            }`}
          >
            <i className="fa fa-users fa-fw w3-margin-right"></i> Mis fotos
          </button>
          <div className={`${openSections.Demo3 ? "w3-show" : "w3-hide"} w3-container`}>
            <div className="w3-row-padding">
              <br />
              {[
                "lights.jpg",
                "nature.jpg",
                "mountains.jpg",
                "forest.jpg",
                "nature.jpg",
                "snow.jpg",
              ].map((img, index) => (
                <div className="w3-half" key={`${img}-${index}`}>
                  <img
                    src={`https://www.w3schools.com/w3images/${img}`}
                    style={{ width: "100%" }}
                    className="w3-margin-bottom"
                    alt={img}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <br />

      <div className="w3-card w3-round w3-white w3-hide-small">
        <div className="w3-container">
          <p>Intereses</p>
          <p>
            {[
              "Noticias",
              "React",
              "UI",
              "Juegos",
              "Amigos",
              "Comida",
              "Diseno",
              "Arte",
              "Fotos",
            ].map((interest) => (
              <span key={interest} className="w3-tag w3-small w3-light-grey w3-margin-right">
                {interest}
              </span>
            ))}
          </p>
        </div>
      </div>
      <br />
    </div>
  );
};
