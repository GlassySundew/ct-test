import { _decorator, Component, Label } from 'cc';

const { ccclass, property, requireComponent } = _decorator;


@ccclass("StatsView")
export class StatsView extends Component {

	@property(Label)
	private turnsCounter: Label;

	@property(Label)
	private scoreCounter: Label;

	
}