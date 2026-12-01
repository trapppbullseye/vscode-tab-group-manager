import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  vscode.window.showInformationMessage('Tab Group Manager is active!');

  context.subscriptions.push(
    vscode.commands.registerCommand('tabGroupManager.createTabGroup', async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        return;
      }

      const groupLabel = await vscode.window.showInputBox({
        prompt: 'Enter a label for the new tab group',
      });

      if (groupLabel) {
        vscode.commands.executeCommand('workbench.action.newGroup');
        vscode.window.activeTextEditor?.document.save();
        vscode.window.showInformationMessage();
      }
    })
  );
}

export function deactivate() {}
