import unittest

from design.block import plan


class Block(unittest.TestCase):
    def test_it_rests_on_the_floor(self):
        self.assertEqual(plan.centre()[1] - plan.DESIGN["size"][1] / 2, 0.0)

    def test_it_stays_on_the_floor_while_it_turns(self):
        self.assertLess(plan.reach(), plan.DESIGN["floor"] / 2)

    def test_the_bevel_leaves_a_face(self):
        self.assertLess(2 * plan.DESIGN["bevel"], min(plan.DESIGN["size"]))
