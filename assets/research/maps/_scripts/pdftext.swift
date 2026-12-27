import Foundation
import PDFKit
let args = CommandLine.arguments
guard args.count > 1, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])) else { print("cannot open"); exit(1) }
print("PAGES \(doc.pageCount)")
for i in 0..<doc.pageCount { if let p = doc.page(at: i) { print("=== page \(i+1)"); print(p.string ?? "") } }
