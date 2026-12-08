# Building models in Blender by script

What holds whatever the engine; the engine's skill says how the result is brought in.

## Running

- Scripts run without a window: `blender -b --factory-startup --python-use-system-env -P <script> -- <absolute output folder>`,
  with the folder that holds `design/` on `PYTHONPATH`. Output folders are passed as absolute paths: a relative one can be
  resolved from the root of the drive.
- A script that reads a design which imports another design needs both the designs' folder and the repository's root on
  `PYTHONPATH`. On Windows, `PYTHONPATH` takes `;` and Windows paths.
- `--factory-startup` leaves user add-ons out; a script that needs one runs without it, with the add-on's profile given in
  `BLENDER_USER_RESOURCES`.
- Large imports are made from scripts, not by hand. Each model script has its command written once, where the project lists
  its commands.

## Units and frames

- Blender is Z up; glTF export turns it to Y up. A script states the frame it reads (the design's) and the one it writes.
- A skeleton for Unreal leaves Blender in centimetres: scene unit scale 0.01, armature and mesh scaled ×100 with the scale
  applied, the armature object named `Armature`. In metres a bone carries a factor 100 the mesh does not show but a
  retargeter does.

## Geometry

- Materials are told apart by slot, not by vertex colour, which imports lose. Glass and every transparent material are a mesh
  of their own (several engines' fast geometry paths do not draw them).
- Rounding a solid without moving its faces: Blender's SDF grid nodes (mesh to SDF grid, offset by minus the radius and back,
  grid to mesh with its threshold set to 0, not the default 0.1, which gives nothing). Smoothing a remeshed solid instead
  shrinks it; offsetting along vertex normals leaves it lumpy.
- A boolean takes its cutter's normals as they are: a closed solid built by hand can come out inside out after recalculating
  normals, and then one solver cuts nothing visible and another empties the host. Every closed solid is checked by its
  signed volume and turned outward before it cuts.
- A boolean cut: the `MANIFOLD` solver, read back through `bpy.data.meshes.new_from_object` of the evaluated object. A
  cutter has no bevel of zero width: faces of no area spoil the cut.
- A surface bounded by slanted edges is gridded along those edges, each row on the edge's own plane: rows at fixed heights
  stop short of a slanted edge and leave a slit.
- Rounding the rim of a part stretched from an outline: rings of the outline drawn inward toward each face (a quarter
  circle), with the rim's faces smooth. A clamped bevel on a filleted outline rounds almost nothing. The outline's own
  corners must be rounded at least as much, or the rings cross in its hollows.
- Text on a model: a font curve converted to a flat mesh and placed by its matrix; its length is `dimensions.x`, read before
  it is joined to anything.

## Pictures

- A render whose colours are counted (a mask, a measure in pixels) uses the Workbench engine with flat light and the view
  transform `Standard`: the default transform changes a pure colour into another.
- Pictures for the director use the photographed textures, projected in Cycles; flat colours read as plastic.
- To look at or try something in a live Blender, its official MCP component can run code in a background Blender; a script
  is still what builds the model.
