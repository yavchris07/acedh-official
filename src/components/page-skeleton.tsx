import React from "react";

interface PageSkeletonProps {
  columns?: number;
  rows?: number;
  showAddButton?: boolean;
  showPagination?: boolean;
}

export const PageSkeleton: React.FC<PageSkeletonProps> = ({
  columns = 5,
  rows = 8,
//   showAddButton = true,
  showPagination = true,
}) => {
  const columnIndices = Array.from({ length: columns }, (_, i) => i);
  const rowIndices = Array.from({ length: rows }, (_, i) => i);

  const getCellWidthClass = (colIndex: number, rowIndex: number) => {
    // Dernière colonne = Actions (2 petits blocs)
    if (colIndex === columns - 1) return "w-4";
    // Première colonne = titre / identifiant principal
    if (colIndex === 0) return rowIndex % 2 === 0 ? "w-44" : "w-56";
    // Deuxième colonne = description / résumé / email
    if (colIndex === 1) return rowIndex % 3 === 0 ? "w-64" : "w-52";
    // Colonnes intermédiaires = dates / statuts / rôles
    return "w-24";
  };

  return (
    <div className="flex flex-col gap-6 animate-pulse">
      {/* Header : Titre "Tableau de bord / ..." + bouton "+" */}
      {/* <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-36 bg-gray-200 rounded-md" />
          <span className="text-gray-300 text-xl font-light">/</span>
          <div className="h-6 w-28 bg-gray-200/80 rounded-md" />
        </div>

        {showAddButton && (
          <div className="h-8 w-8 bg-green-700/25 rounded-full shrink-0" />
        )}
      </div> */}

      {/* TableData */}
      <div className="flex flex-col gap-4">
        <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg shadow-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/70">
                {columnIndices.map((colIndex) => (
                  <th
                    key={colIndex}
                    className={`py-3.5 px-4 ${
                      colIndex === columns - 1 ? "text-right" : ""
                    }`}
                  >
                    <div
                      className={`h-3.5 bg-gray-200 rounded ${
                        colIndex === columns - 1
                          ? "w-14 ml-auto"
                          : colIndex === 1
                          ? "w-24"
                          : "w-20"
                      }`}
                    />
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {rowIndices.map((rowIndex) => (
                <tr key={rowIndex} className="h-12">
                  {columnIndices.map((colIndex) => {
                    const isActionsCol = colIndex === columns - 1;

                    return (
                      <td key={colIndex} className="py-3 px-4">
                        {isActionsCol ? (
                          <div className="flex items-center justify-end gap-2.5">
                            <div className="h-4 w-4 bg-blue-100 rounded-sm" />
                            <div className="h-4 w-4 bg-red-100 rounded-sm" />
                          </div>
                        ) : (
                          <div
                            className={`h-3.5 bg-gray-200 rounded ${getCellWidthClass(
                              colIndex,
                              rowIndex
                            )}`}
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {showPagination && (
          <div className="flex items-center gap-3">
            <div className="h-9 w-24 bg-gray-200 rounded-full" />
            <div className="h-4 w-20 bg-gray-200 rounded" />
            <div className="h-9 w-20 bg-green-100 rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
};