-- Two small additions, no outside dependencies:
-- 1. `in-progress: true` puts a "working draft" note at the top of a post.
-- 2. `source-link` (https only) adds "Where to find it" at the end of an
--    Off the Clock post.
local function truthy(v)
  if v == nil then return false end
  if type(v) == "boolean" then return v end
  return pandoc.utils.stringify(v) == "true"
end

function Pandoc(doc)
  if not quarto.doc.is_format("html") then return doc end
  if truthy(doc.meta["in-progress"]) then
    doc.blocks:insert(1, pandoc.Div(
      pandoc.Para({ pandoc.Strong("Working draft."), pandoc.Space(),
        pandoc.Str("I'm still revising this piece, so it may change.") }),
      pandoc.Attr("", {"in-progress-note"})))
  end
  local link = doc.meta["source-link"]
  if not link then return doc end
  local url = pandoc.utils.stringify(link)
  if not url:match("^https://[%w%-%.]+%.%a+[/%w%-%._~%%:?#@!$&'()*+,;=]*$") then return doc end
  local host = url:match("^https://([^/:]+)"):gsub("^www%.", "")
  doc.blocks:insert(pandoc.Div(
    pandoc.Para({ pandoc.Str("Where to find it: "), pandoc.Link(host, url) }),
    pandoc.Attr("", {"source-link"})))
  return doc
end
