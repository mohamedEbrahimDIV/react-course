/* eslint-disable react/prop-types */
import FilledFullStar from "../assets/filledFullStar.svg?react";
import EmptyFullStar from "../assets/emptyFullStar.svg?react";
function Stars({item}) {
  return (
    <div
      style={{
        font: "bold 20px system-ui",
        display: "flex",
        alignItems: "flex-end",
        gap: "5px",
      }}
    >
      Rate:
      {Array(5)
        .fill(0)
        .map((_, index) => {
          if (item.rating.rate >= index + 1) {
            return (
              <FilledFullStar
                key={index}
                height="23"
                width="23"
                fill="#f60"
                stroke="#f60"
              />
            );
          } else if (item.rating.rate < index + 1 && item.rating.rate > index) {
            return (
              <div
                key={index}
                style={{
                  position: "relative",
                  display: "inline-block",
                  width: "23px",
                  height: "23px",
                }}
              >
                <EmptyFullStar
                  style={{
                    position: "absolute",
                    top: "0",
                    left: "0",
                  }}
                  width="23"
                  height="23"
                />
                <div
                  style={{
                    position: "absolute",
                    top: "0",
                    left: "0",
                    width: "50%",
                    height: "23px",
                    overflow: "hidden",
                  }}
                >
                  <FilledFullStar
                    style={{
                      position: "absolute",
                      top: "0",
                      left: "0",
                      width: "23px",
                      height: "23px",
                    }}
                    height="23"
                    width="23"
                    fill="#f60"
                    stroke="#f60"
                  />
                </div>
              </div>
            );
          } else {
            return (
              <EmptyFullStar
                style={{}}
                key={index}
                height="23"
                width="23"
                fill="#f60"
                stroke="#f60"
              />
            );
          }
        })}
      ({item.rating.count} rates)
    </div>
  );
}
export default Stars;
