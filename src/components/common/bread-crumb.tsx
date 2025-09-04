import { ChevronRight } from "lucide-react";
import React from "react";
import { Link, useMatches } from "react-router-dom";

export function Breadcrumbs() {
  const matches = useMatches();

  const breadcrumbMatches = matches.filter((match) => (match.handle as any)?.crumb);

  return (
    <nav className="flex items-center space-x-2 text-sm">
      {breadcrumbMatches.map((match, index) => {
        const Crumb = (match.handle as any).crumb;
        return (
          <React.Fragment key={match.pathname}>
            <Link to={match.pathname} className="text-gray-500 hover:text-gray-700 py-2 text-md">
              {Crumb()}
            </Link>
            {index < breadcrumbMatches.length - 1 && (
              <span className="text-gray-400"><ChevronRight className="w-4 h-4" /></span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
