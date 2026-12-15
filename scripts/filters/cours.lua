-- ============================================================
--  Filtre pandoc : une seule source Markdown -> page web + PDF
--  Blocs : ::: definition | theoreme | propriete | remarque | exemple
--          methode | retenir | attention | demonstration
--          exercice | solution | interactive
-- ============================================================
local labels = {
  definition = "Définition", theoreme = "Théorème", propriete = "Propriété",
  remarque = "Remarque", exemple = "Exemple", methode = "Méthode",
  retenir = "À retenir", attention = "Attention", demonstration = "Démonstration",
}
local colors = {
  definition = "cdef", theoreme = "cthe", propriete = "cpro", remarque = "crem",
  exemple = "cexe", methode = "cmet", retenir = "cret", attention = "catt",
  demonstration = "crem",
}

local figdir_web, figdir_tex = "/figures", "figures"
local hide_solutions = false

function Meta(m)
  if m.figdir_web then figdir_web = pandoc.utils.stringify(m.figdir_web) end
  if m.figdir_tex then figdir_tex = pandoc.utils.stringify(m.figdir_tex) end
  if m.sans_corrige then hide_solutions = true end
end

local function is_latex() return FORMAT:match("latex") ~= nil end

local function tex_escape(s)
  local map = {
    ["\\"] = "\\textbackslash{}", ["&"] = "\\&", ["%"] = "\\%", ["$"] = "\\$",
    ["#"] = "\\#", ["_"] = "\\_", ["{"] = "\\{", ["}"] = "\\}",
    ["~"] = "\\textasciitilde{}", ["^"] = "\\textasciicircum{}",
  }
  return (s:gsub("[\\&%%$#_{}~^]", map))
end

local function html_escape(s)
  return (s:gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;"):gsub('"', "&quot;"))
end

-- Dans un encadré LaTeX (tcolorbox), un environnement `figure` flottant est interdit :
-- on le remplace par une image centrée avec sa légende.
local function defloat(blocks)
  if not is_latex() then return blocks end
  local div = pandoc.Div(blocks)
  div = pandoc.walk_block(div, {
    Figure = function(fig)
      local img
      pandoc.walk_block(pandoc.Div(fig.content), { Image = function(i) img = i end })
      if not img then return nil end
      local w = img.attributes["width"]
      local frac = "0.6"
      if w and w:match("%%$") then frac = string.format("%.2f", tonumber((w:gsub("%%", ""))) / 100) end
      local cap = pandoc.write(pandoc.Pandoc(fig.caption.long), "latex"):gsub("\n+$", "")
      return pandoc.RawBlock("latex", "\\begin{center}\\includegraphics[width=" .. frac ..
        "\\linewidth]{" .. img.src .. "}\\\\[3pt]{\\sffamily\\small " .. cap .. "}\\end{center}")
    end,
  })
  return div.content
end

-- Les Meta doivent être lues avant le reste du document
return {
  { Meta = Meta },
  {
    Image = function(img)
      if not img.src:match("^https?:") and not img.src:match("^/") then
        if is_latex() then
          img.src = figdir_tex .. "/" .. img.src .. ".pdf"
        else
          img.src = figdir_web .. "/" .. img.src .. ".svg"
          img.attributes["loading"] = "lazy"
        end
      end
      return img
    end,
  },
  {
    Div = function(el)
      local cls = el.classes[1]
      if not cls then return nil end
      local titre = el.attributes["titre"] or ""

      -- ---------- Blocs de cours ----------
      if labels[cls] then
        if is_latex() then
          local out = {
            pandoc.RawBlock("latex", string.format("\\begin{blocbox}{%s}{%s}{%s}",
              colors[cls], labels[cls], tex_escape(titre))),
          }
          for _, b in ipairs(defloat(el.content)) do table.insert(out, b) end
          if cls == "demonstration" then
            table.insert(out, pandoc.RawBlock("latex", "\\hfill$\\square$"))
          end
          table.insert(out, pandoc.RawBlock("latex", "\\end{blocbox}"))
          return out
        else
          local head = labels[cls]
          local t = '<p class="bloc-titre"><span class="bloc-label">' .. head .. "</span>"
          if titre ~= "" then t = t .. '<span class="bloc-sous-titre">' .. html_escape(titre) .. "</span>" end
          t = t .. "</p>"
          local out = { pandoc.RawBlock("html", '<div class="bloc bloc-' .. cls .. '">' .. t) }
          for _, b in ipairs(el.content) do table.insert(out, b) end
          table.insert(out, pandoc.RawBlock("html", "</div>"))
          return out
        end
      end

      -- ---------- Exercices ----------
      if cls == "exercice" then
        if is_latex() then
          local nom = el.attributes["nom"] or "Exercice"
          local out = { pandoc.RawBlock("latex", "\\begin{exobox}{" .. tex_escape(nom) .. "}{" .. tex_escape(titre) .. "}") }
          for _, b in ipairs(defloat(el.content)) do table.insert(out, b) end
          table.insert(out, pandoc.RawBlock("latex", "\\end{exobox}"))
          return out
        else
          local t = ""
          if titre ~= "" then t = '<span class="exo-titre">' .. html_escape(titre) .. "</span>" end
          local nom = el.attributes["nom"] or "Exercice"
          local out = { pandoc.RawBlock("html", '<div class="exercice"><p class="exo-entete" data-nom="' .. html_escape(nom) .. '">' .. t .. "</p>") }
          for _, b in ipairs(el.content) do table.insert(out, b) end
          table.insert(out, pandoc.RawBlock("html", "</div>"))
          return out
        end
      end

      if cls == "solution" then
        if hide_solutions then return {} end
        if is_latex() then
          local out = { pandoc.RawBlock("latex", "\\begin{solbox}") }
          for _, b in ipairs(el.content) do table.insert(out, b) end
          table.insert(out, pandoc.RawBlock("latex", "\\end{solbox}"))
          return out
        else
          local out = { pandoc.RawBlock("html", '<details class="solution"><summary>Voir la correction</summary><div class="solution-corps">') }
          for _, b in ipairs(el.content) do table.insert(out, b) end
          table.insert(out, pandoc.RawBlock("html", "</div></details>"))
          return out
        end
      end

      -- ---------- Figure interactive (web) / figure statique (PDF) ----------
      if cls == "interactive" then
        local comp = el.attributes["component"]
        local fallback = el.attributes["fallback"]
        if is_latex() then
          local out = {}
          if fallback then
            table.insert(out, pandoc.RawBlock("latex",
              "\\begin{figure}\\centering\\includegraphics[width=0.62\\linewidth]{" ..
              figdir_tex .. "/" .. fallback .. ".pdf}\\caption{" .. tex_escape(titre) ..
              " (figure interactive sur le site)}\\end{figure}"))
          end
          return out
        else
          return pandoc.RawBlock("html",
            '<div data-component="' .. comp .. '" data-title="' .. html_escape(titre) .. '"></div>')
        end
      end

      return nil
    end,
  },
}
