import React, { useState } from "react";
import PropTypes from "prop-types";
import MapBox, { Marker, Popup, NavigationControl } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Link } from "react-router-dom";
import "./style.scss";

function MapCandidate({ markers = [], className }) {
  // popupOpen: object keyed by marker id -> boolean
  const [popupOpen, setPopupOpen] = useState({});

  const [viewPort] = useState({
    // Hyderabad
    latitude: 17.3850,
    longitude: 78.4867,
    zoom: 12,
  });

  // toggle a single popup by id
  const togglePopup = (id, value) => {
    setPopupOpen((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section className={`wd-feature-map ${className ? className : ""}`}>
      <div className="tf-slider slider-map style-1 candidate-map">
        <MapBox
          mapLib={import("mapbox-gl")}
          initialViewState={{ ...viewPort }}
          scrollZoom={false}
          // use env var in production; token left as fallback for quick local testing
          mapboxAccessToken={
            process.env.REACT_APP_MAPBOX_TOKEN ||
            "pk.eyJ1IjoidGhlbWVzZmxhdCIsImEiOiJjbGt3NGxtYncwa2F2M21saHM3M21uM3h2In0.9NbzjykXil1nELxQ1V8rkA"
          }
          style={{ width: "100%", height: 600 }}
          mapStyle="mapbox://styles/themesflat/cll6d64hy00m901pd1tbe65ra"
        >
          {Array.isArray(markers) &&
            markers.slice(6, 12).map((item) => {
              // defensive: skip marker if missing coords
              if (
                item == null ||
                typeof item.latitude !== "number" ||
                typeof item.longitude !== "number"
              ) {
                return null;
              }

              return (
                <div key={item.id}>
                  <Marker longitude={item.longitude} latitude={item.latitude} anchor="center">
                    <div
                      className="marker marker-logo-cty"
                      onClick={() => togglePopup(item.id, !popupOpen[item.id])}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={item.img}
                        alt={item.title || "marker"}
                        style={{ width: "28px", height: "28px" }}
                      />
                    </div>
                  </Marker>

                  {popupOpen[item.id] && (
                    <Popup
                      key={item.id}
                      longitude={item.longitude}
                      latitude={item.latitude}
                      anchor="center"
                      closeOnClick={false}
                      closeButton={true}
                      offsetLeft={10}
                      // only close the popup for this marker
                      onClose={() => togglePopup(item.id, false)}
                    >
                      <div className="marker-popup">
                        <img src={item.img} alt="img" />
                        <div className="content">
                          <h4>{item.title}</h4>
                          <h3>
                            <Link to="/Jobsingle_v1">
                              {item.name}&nbsp;<span className="icon-bolt" />
                            </Link>
                          </h3>
                          <ul className="info">
                            <li>{item.cate}</li>
                            <li>
                              <i className="icon-map-pin" /> {item.address}
                            </li>
                          </ul>
                        </div>
                      </div>
                    </Popup>
                  )}
                </div>
              );
            })}

          <NavigationControl position="top-left" />
        </MapBox>
      </div>
    </section>
  );
}

MapCandidate.propTypes = {
  markers: PropTypes.arrayOf(PropTypes.object),
  className: PropTypes.string,
};

export default MapCandidate;
