{
  description = "cy design system: components and themes";

  outputs =
    { self }:
    let
      packages = "${self}/packages";
      ifExists = path: if builtins.pathExists path then path else null;
      theme =
        directory:
        let
          root = "${packages}/${directory}";
          package = builtins.fromJSON (builtins.readFile "${root}/package.json");
        in
        if package ? theme then
          [
            {
              name = package.theme.id;
              value = {
                inherit (package.theme) id wordmark;
                claim = package.theme.claim or null;
                mark = if package.theme ? mark then "${root}/${package.theme.mark}" else null;
                lockup = if package.theme ? lockup then "${root}/${package.theme.lockup}" else null;
                # In load order: every theme sits on cy's own tokens.
                tokens = [
                  "${packages}/cy/tokens.css"
                ]
                ++ (if directory == "cy" then [ ] else [ "${root}/tokens.css" ]);
                stylesheet = ifExists "${root}/theme.css";
                fonts = ifExists "${root}/fonts";
              };
            }
          ]
        else
          [ ];
    in
    {
      # Every package with a "theme" in its package.json, by id. Plain paths and
      # strings, the same on every system. See "Themes" in README.md.
      themes = builtins.listToAttrs (
        builtins.concatMap theme (builtins.attrNames (builtins.readDir packages))
      );
    };
}
