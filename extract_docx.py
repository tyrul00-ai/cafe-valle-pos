import zipfile
import xml.etree.ElementTree as ET
import os
import glob

def extract_text(doc_path):
    try:
        with zipfile.ZipFile(doc_path) as docx:
            xml_content = docx.read('word/document.xml')
            tree = ET.fromstring(xml_content)
            # The XML namespace for Word docx
            namespace = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            text = []
            for paragraph in tree.findall('.//w:p', namespace):
                texts = [node.text for node in paragraph.findall('.//w:t', namespace) if node.text]
                if texts:
                    text.append(''.join(texts))
            return '\n'.join(text)
    except Exception as e:
        return str(e)

base_dir = r"c:\Users\tyrul\Downloads\sistema cafe Valle-20260219T215033Z-1-001\sistema cafe Valle"
docx_files = glob.glob(os.path.join(base_dir, '**', '*.docx'), recursive=True)

for file in docx_files:
    txt_path = file + ".txt"
    pass
    text = extract_text(file)
    with open(txt_path, 'w', encoding='utf-8') as f:
        f.write(text)
print("Done")
