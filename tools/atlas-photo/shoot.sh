# All the photographs, most-seen first. Finished ones are skipped, so it can be stopped and started again.
#   BLENDER=<blender.exe> bash shoot.sh <work folder> <galaxy.exr>
D=$1 G=$2; H=$(cd "$(dirname "$0")" && (pwd -W 2>/dev/null || pwd)); mkdir -p "$D/full"
go() { "$BLENDER" -b --factory-startup -P "$H/render.py" -- "$D/model" "$G" "$D/full" 1920 72 "$@" 2>&1 | grep -E "PHOTO|Error|no material"; }
go overview:usual:overview aperture:usual:aperture readout:usual:readout plate:usual:plate field:usual:field law:usual:law source:usual:source
go plate-side:leaves:plate-side lab-cell:cell:lab-cell lab-source-plates:plates:lab-source lab-law:law:lab-law
for r in full effective residue null; do go lab-routes-$r:$r:lab-routes; done
go lab-source:source:lab-source overview-probe:probe:overview readout-probe:probe:readout
for i in 0 1 2 3 4 5 6 7 8 9; do p=iris$i; [ $i = 4 ] && p=usual
  go aperture-iris$i:$p:aperture:0.3,0.17,0.44,0.8 overview-iris$i:$p:overview:0.41,0.42,0.155,0.29 law-iris$i:$p:law:0.62,0.31,0.33,0.62; done
echo DONE
