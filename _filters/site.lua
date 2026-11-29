-- Off the Clock: an optional `source-link` (https only) shown at the end of
-- a post as "Where to find it". No outside dependencies.
function Pandoc(doc)
  if not quarto.doc.is_format("html") then return doc end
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
