import Foundation
import Vision
import ImageIO
// usage: ocr image.jpg > lines.json  (boxes as fractions from top-left)
let url = URL(fileURLWithPath: CommandLine.arguments[1])
guard let src = CGImageSourceCreateWithURL(url as CFURL, nil), let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else { exit(1) }
let req = VNRecognizeTextRequest()
req.recognitionLevel = .accurate
req.usesLanguageCorrection = true
try VNImageRequestHandler(cgImage: img, options: [:]).perform([req])
var out: [[String: Any]] = []
for o in req.results ?? [] {
  guard let t = o.topCandidates(1).first else { continue }
  let b = o.boundingBox
  out.append(["t": t.string, "x0": b.minX, "y0": 1 - b.maxY, "x1": b.maxX, "y1": 1 - b.minY])
}
print(String(data: try JSONSerialization.data(withJSONObject: out), encoding: .utf8)!)
