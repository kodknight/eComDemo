import React from "react";
import useMediaQuery from "../../hooks/mediaQuery";
import { NotFound } from "../NotFound";
import "./table.scss";
import { LuTableProperties } from "react-icons/lu";
import IconButton from "../IconButton";
import { LuRepeat1 } from "react-icons/lu";

export const Table = ({
  headers,
  isEmpty = false,
  children,
  className = "",
  onLoadMore,
  ...rest
}) => {
  return (
    <div className={`table-container ${className}`}   {...rest}
>
      {!isEmpty ? (
        <>
          <table>
            <thead>
              <tr>
                {headers.map((head, headIndex) => (
                  <th key={headIndex}>{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>{children}</tbody>
          </table>
          {onLoadMore && (
            <IconButton
              Icon={LuRepeat1}
              onClick={onLoadMore}
              className="absolute right-1/2 translate-x-1/2"
            />
          )}
        </>
      ) : (
        <NotFound
          title="Looks like the list is empty."
          desc="please add new items!"
        >
          <LuTableProperties />
        </NotFound>
      )}
    </div>
  );
};

export const TableRow = React.memo(({ rowData, ...rest}) => {
  const isMobile = useMediaQuery("768px");
  return (
    <tr { ...rest}>
      {rowData.map((colData, colDataIndex) => (
        <td
          key={colDataIndex}
          className={typeof colData !== "string" && isMobile ? "right" : null}
        >
          {colData}
        </td>
      ))}
    </tr>
  );
});
