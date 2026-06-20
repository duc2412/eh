from pathlib import Path

path = Path('app/construction/page.tsx')
text = path.read_text(encoding='utf-8')

old_grid = '                <div className="grid grid-cols-1 md:grid-cols-3">'
new_grid = '                <div className="grid grid-cols-1 md:grid-cols-3 group">'

old_link = '                          className="group/card block h-full overflow-hidden bg-white transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)]"'
new_link = '                          className="group/card block h-full overflow-hidden bg-white transition-all duration-500 ease-out group-hover:opacity-70 hover:opacity-100 group-hover:blur-sm hover:blur-none hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)]"'

count_grid = text.count(old_grid)
count_link = text.count(old_link)
print('grid occurrences before:', count_grid)
print('link occurrences before:', count_link)

text = text.replace(old_grid, new_grid)
text = text.replace(old_link, new_link)

count_grid_after = text.count(old_grid)
count_link_after = text.count(old_link)
print('grid occurrences after:', count_grid_after)
print('link occurrences after:', count_link_after)

path.write_text(text, encoding='utf-8')
print('updated')
